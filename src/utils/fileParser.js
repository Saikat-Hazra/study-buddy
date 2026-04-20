import * as pdfjsLib from 'pdfjs-dist';

// Use CDN worker to avoid bundling the large worker file
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const SUPPORTED = ['txt', 'md', 'pdf', 'docx'];

/** Returns the file extension in lowercase. */
function ext(file) {
  return file.name.split('.').pop().toLowerCase();
}

/** Read a plain-text file with the FileReader API. */
function readAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = (e) => resolve(e.target.result);
    reader.onerror = ()  => reject(new Error('Could not read file.'));
    reader.readAsText(file);
  });
}

/** Extract all text from a PDF via pdfjs-dist (runs entirely in-browser). */
async function parsePDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page    = await pdf.getPage(i);
    const content = await page.getTextContent();
    const lineText = content.items.map((item) => item.str).join(' ');
    pages.push(lineText);
  }
  return pages.join('\n\n').trim();
}

/** Extract raw text from a .docx file via mammoth (runs entirely in-browser). */
async function parseDOCX(file) {
  // Dynamic import keeps mammoth out of the main bundle until needed
  const mammoth    = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result     = await mammoth.extractRawValue({ arrayBuffer });
  return result.value.trim();
}

/**
 * Primary export — accepts a File object and returns the extracted text.
 * Throws a user-friendly error for unsupported types.
 */
export async function parseFile(file) {
  const fileExt = ext(file);

  if (!SUPPORTED.includes(fileExt)) {
    throw new Error(
      `Unsupported file type ".${fileExt}". Please upload a .txt, .md, .pdf, or .docx file.`
    );
  }

  if (fileExt === 'txt' || fileExt === 'md')  return readAsText(file);
  if (fileExt === 'pdf')                        return parsePDF(file);
  if (fileExt === 'docx')                       return parseDOCX(file);
}

/** Human-readable file size string, e.g. "2.3 MB" */
export function formatFileSize(bytes) {
  if (bytes < 1024)       return `${bytes} B`;
  if (bytes < 1024 ** 2)  return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}
