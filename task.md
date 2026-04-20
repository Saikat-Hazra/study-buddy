# Study Buddy Development Tasks

## Phase 1: Foundation Setup
- `[ ]` Install all explicit dependencies (`react-router-dom`, `react-icons`, `react-toastify`, `react-hook-form`, `yup`, `recharts`, `react-calendar`, `date-fns`, `framer-motion`, `animejs`, `axios`, `uuid`).
- `[ ]` Install and configure `TailwindCSS` (v3.x for CRA).
- `[ ]` Update `index.css` to include Tailwind directives and global base styles.
- `[ ]` Build generic UI components (`Card.jsx`, `Button.jsx`, `Badge.jsx`, `AnimatedCard.jsx`).

## Phase 2: State & Context 
- `[ ]` Implement `utils/helpers.js` and `utils/dateHelpers.js`.
- `[ ]` Implement `services/localDb.js` or directly inside hooks.
- `[ ]` Create Context API: `StudyContext.jsx` and `StudyProvider.jsx`.
- `[ ]` Create hooks: `useSubjects.js`, `useTopics.js`, `useTasks.js`, `useProgress.js`.
- `[ ]` Setup routing in `App.jsx`.

## Phase 3: Features - Subjects & Topics
- `[ ]` Implement `Subjects.jsx` page.
- `[ ]` Implement `SubjectForm.jsx` (with `react-hook-form` & `yup`), `SubjectList.jsx`, `SubjectCard.jsx`.
- `[ ]` Implement `TopicList.jsx`, `TopicForm.jsx`, `TopicItem.jsx`.

## Phase 4: Features - Tasks, Calendar & Dashboard
- `[ ]` Implement `/tasks` (`Tasks.jsx` page).
- `[ ]` Implement `TaskTabs.jsx`, `TaskList.jsx`, `TaskCard.jsx`, `TaskForm.jsx`, `TaskFilter.jsx`, `TaskSearch.jsx`.
- `[ ]` Implement `Dashboard.jsx`.
- `[ ]` Implement `ProgressChart.jsx` / `WeeklyBarChart.jsx` using `recharts`.
- `[ ]` Implement Revision Planner logic.

## Phase 5: AI Tools Integration
- `[ ]` Scaffold `/ai-tools` page (`AITools.jsx`).
- `[ ]` Create Settings UI module for API Key/Base URL configuration.
- `[ ]` Integrate `aiService.js` to handle `axios` calls.
- `[ ]` Wrap output in `animejs` / `framer-motion` typing animation.
- `[ ]` Add feedback toasts using `react-toastify`.
