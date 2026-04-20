import React, { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import Card from './Card';

const AnimatedCard = ({ children, delay = 0, className = '', hover = false, onClick, style }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    anime({
      targets: cardRef.current,
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 600,
      easing: 'easeOutQuart',
      delay: delay,
    });
  }, [delay]);

  return (
    <div ref={cardRef} style={{ opacity: 0 }}>
      <Card className={className} hover={hover} onClick={onClick} style={style}>
        {children}
      </Card>
    </div>
  );
};

export default AnimatedCard;
