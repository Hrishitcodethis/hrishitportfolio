import { MouseEvent } from 'react';

/**
 * Handle mouse move inside cards to dynamically calculate 3D tilt angles
 * and spotlight radial overlay coordinate offsets.
 */
export function handleCardMouseMove(e: MouseEvent<HTMLElement>, maxTilt: number = 6) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  card.style.setProperty('--mouse-x', `${x}px`);
  card.style.setProperty('--mouse-y', `${y}px`);

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -maxTilt;
  const rotateY = ((x - centerX) / centerX) * maxTilt;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  card.style.zIndex = '10';
}

/**
 * Reset card tilts and scales back to default flat constraints on mouse-leave.
 */
export function handleCardMouseLeave(e: MouseEvent<HTMLElement>) {
  const card = e.currentTarget;
  card.style.transform = '';
  card.style.zIndex = '';
}
