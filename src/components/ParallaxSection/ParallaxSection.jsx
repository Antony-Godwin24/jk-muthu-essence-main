import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

export const ParallaxSection = ({ children, speed = 0.5, sx = {} }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const scrolled = window.pageYOffset;
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const isInView = rect.top < window.innerHeight && rect.bottom >= 0;
      
      if (isInView) {
        const yPos = -(scrolled * speed);
        section.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <Box ref={sectionRef} sx={sx}>
      {children}
    </Box>
  );
};