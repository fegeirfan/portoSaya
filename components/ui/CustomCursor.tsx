'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;

    if (!cursor || !ring) {
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      frame = window.requestAnimationFrame(animate);
    };

    const grow = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'rgba(232,255,71,0.6)';
    };

    const shrink = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(232,255,71,0.4)';
    };

    const interactiveElements = Array.from(
      document.querySelectorAll('a, button, .skill-tag, .project-card'),
    );

    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', grow);
      element.addEventListener('mouseleave', shrink);
    });

    document.addEventListener('mousemove', onMouseMove);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', onMouseMove);
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', grow);
        element.removeEventListener('mouseleave', shrink);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
