import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Check } from 'lucide-react';
import './ChromaGrid.css';

export interface ChromaSkillCategory {
  name: string;
  items: string[];
  moduleNumber?: string;
  icon?: React.ComponentType<{ className?: string }>;
  experienceLabel?: string;
}

export interface ChromaGridProps {
  categories: ChromaSkillCategory[];
  className?: string;
  radius?: number;
  columns?: number;
  rows?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
}

type SetterFn = (v: number | string) => void;

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  categories,
  className = '',
  radius = 320,
  columns = 3,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.6,
  ease = 'power3.out'
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const setX = useRef<SetterFn | null>(null);
  const setY = useRef<SetterFn | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, '--x', 'px') as SetterFn;
    setY.current = gsap.quickSetter(el, '--y', 'px') as SetterFn;
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true
    });
  };

  const handleMove = (e: React.PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true
    });
  };

  const handleCardMove: React.MouseEventHandler<HTMLElement> = e => {
    const card = e.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      style={
        {
          '--r': `${radius}px`,
          '--cols': columns,
          '--rows': rows
        } as React.CSSProperties
      }
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {categories.map((cat, i) => {
        const Icon = cat.icon;
        const modNum = cat.moduleNumber || (i + 1 < 10 ? `MODULE 0${i + 1}` : `MODULE ${i + 1}`);

        return (
          <article
            key={cat.name}
            className="chroma-card"
            onMouseMove={handleCardMove}
          >
            {/* Top section: Header + Pills */}
            <div>
              {/* Card Header: Icon + Module number + Title */}
              <div className="chroma-card-header">
                {Icon && (
                  <div className="chroma-icon-box">
                    <Icon className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <span className="chroma-module-tag">{modNum}</span>
                  <h3 className="chroma-card-title">{cat.name}</h3>
                </div>
              </div>

              {/* Skills Pill Badges with check icons */}
              <div className="chroma-pills-wrap">
                {cat.items.map((item) => (
                  <span key={item} className="chroma-skill-pill">
                    <Check />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="chroma-card-footer">
              <span className="tool-count">{cat.items.length} tools</span>
              <span className="exp-label">{cat.experienceLabel || 'Hands-On Experience'}</span>
            </div>
          </article>
        );
      })}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;
