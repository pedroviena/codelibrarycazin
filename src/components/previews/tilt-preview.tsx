'use client';

import { useRef } from 'react';

const tiltElementStyle: React.CSSProperties = {
  width: '200px',
  height: '200px',
  background: '#673AB7',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '16px',
  transition: 'transform 0.1s',
  willChange: 'transform',
};

export function TiltPreview() {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (!ref.current) return;
    
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const yRotation = (x / rect.width) * 40;
    const xRotation = (y / rect.height) * -40;

    target.style.transform = `perspective(500px) scale(1.05) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
  }

  const onMouseOut = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.transform = `perspective(500px) scale(1) rotateX(0) rotateY(0)`;
  }

  return (
    <div
        ref={ref}
        style={tiltElementStyle}
        onMouseMove={onMouseMove}
        onMouseOut={onMouseOut}
    >
        Inclinação 3D
    </div>
  );
}
