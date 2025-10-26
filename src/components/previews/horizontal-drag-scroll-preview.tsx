'use client';

import React, { useRef, useState, useEffect } from 'react';

const itemStyle: React.CSSProperties = {
    flexShrink: 0,
    width: '200px',
    height: '150px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'hsl(var(--muted))',
    borderRadius: 'var(--radius)',
    color: 'hsl(var(--muted-foreground))',
};

const containerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '1rem',
    overflowX: 'auto',
    cursor: 'grab',
    userSelect: 'none',
    padding: '1rem',
};

export function HorizontalDragScrollPreview() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const onMouseDown = (e: MouseEvent) => {
            setIsDragging(true);
            container.style.cursor = 'grabbing';
            setStartX(e.pageX - container.offsetLeft);
            setScrollLeft(container.scrollLeft);
        };

        const onMouseLeave = () => {
            setIsDragging(false);
            container.style.cursor = 'grab';
        };

        const onMouseUp = () => {
            setIsDragging(false);
            container.style.cursor = 'grab';
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2;
            container.scrollLeft = scrollLeft - walk;
        };

        container.addEventListener('mousedown', onMouseDown);
        container.addEventListener('mouseleave', onMouseLeave);
        container.addEventListener('mouseup', onMouseUp);
        container.addEventListener('mousemove', onMouseMove);

        return () => {
            container.removeEventListener('mousedown', onMouseDown);
            container.removeEventListener('mouseleave', onMouseLeave);
            container.removeEventListener('mouseup', onMouseUp);
            container.removeEventListener('mousemove', onMouseMove);
        };
    }, [isDragging, startX, scrollLeft]);

    return (
        <div
            ref={containerRef}
            style={containerStyle}
            className="hide-scrollbar"
        >
            {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} style={itemStyle}>
                    <img src={`https://picsum.photos/seed/hdrag${i + 1}/200/150`} alt={`Item ${i + 1}`} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius)'}} />
                </div>
            ))}
            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
}
