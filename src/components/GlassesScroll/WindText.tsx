"use client";

import React, { Children, ReactNode, cloneElement, isValidElement } from "react";

interface WindTextProps {
  children: ReactNode;
  mode: "in" | "out" | "visible" | "hidden";
  progress: number; // 0 to 1
}

export const WindText = ({ children, mode, progress }: WindTextProps) => {
  // Pass 1: Count characters
  // We memoize this if possible, but children might change? 
  // For this use case, children are likely static structure.
  
  const countChars = (node: ReactNode): number => {
    let count = 0;
    Children.forEach(node, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        count += String(child).length;
      } else if (isValidElement(child)) {
        const props = child.props as { children?: ReactNode };
        if (props.children) count += countChars(props.children);
      }
    });
    return count;
  };

  const totalChars = countChars(children);
  const charCounter = { current: 0 };

  // Pass 2: Render
  const renderNodes = (node: ReactNode): ReactNode => {
    return Children.map(node, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        const text = String(child);
        // Split into words and spaces to prevent mid-word breaks
        const tokens = text.split(/(\s+)/); // Split but keep spaces

        return tokens.map((token, tokenIdx) => {
          if (/^\s+$/.test(token)) {
            // It's whitespace - render each space
            return token.split("").map((space, i) => {
              const globalIndex = charCounter.current++;
              return (
                <WindChar
                  key={`space-${tokenIdx}-${i}-${globalIndex}`}
                  char={space}
                  index={globalIndex}
                  total={totalChars}
                  mode={mode}
                  progress={progress}
                />
              );
            });
          }

          // It's a word - wrap in nowrap span to prevent breaking
          const wordChars = token.split("").map((char, i) => {
            const globalIndex = charCounter.current++;
            return (
              <WindChar
                key={`char-${tokenIdx}-${i}-${globalIndex}`}
                char={char}
                index={globalIndex}
                total={totalChars}
                mode={mode}
                progress={progress}
              />
            );
          });

          return (
            <span key={`word-${tokenIdx}`} style={{ whiteSpace: "nowrap" }}>
              {wordChars}
            </span>
          );
        });
      }

      if (isValidElement(child)) {
        const props = child.props as { children?: ReactNode };
        if (props.children) {
          return cloneElement(child, {
            ...props,
            children: renderNodes(props.children),
          } as Record<string, unknown>);
        }
        return child;
      }

      return child;
    });
  };

  return <>{renderNodes(children)}</>;
};

const WindChar = ({ char, index, total, mode, progress }: { 
  char: string, index: number, total: number, mode: string, progress: number 
}) => {
  // Handle space
  if (char === " ") {
    // We render a space that takes up room
    return <span style={{ display: "inline-block", whiteSpace: "pre" }}>&nbsp;</span>;
  }

  // Animation Constants
  // We want a wave that flows left to right.
  // "Flow in feathers like in the wind"
  
  // Each character's animation duration as a fraction of the total transition
  const charDuration = 0.4; // 40% of the time is active animating
  const spread = 1 - charDuration;
  
  // Start time for this character
  const safeTotal = Math.max(total - 1, 1);
  const start = (index / safeTotal) * spread;
  const end = start + charDuration;
  
  // Calculate local progress (p) 0 to 1
  let p = 0;
  if (progress <= start) p = 0;
  else if (progress >= end) p = 1;
  else p = (progress - start) / charDuration;
  
  // Easing
  const ease = (t: number) => t * t * (3 - 2 * t); // Smoothstep
  const smoothP = ease(p);

  const style: React.CSSProperties = {
    display: "inline-block",
    whiteSpace: "pre",
    willChange: "opacity, transform, filter",
    backfaceVisibility: "hidden", // Crisp rendering
  };

  if (mode === "visible") {
    style.opacity = 1;
    style.transform = "translate3d(0,0,0) rotate(0deg)";
    style.filter = "blur(0px)";
  } else if (mode === "hidden") {
    style.opacity = 0;
  } else if (mode === "in") {
    // Fade In (0 -> 1)
    // Wind blows from Left.
    // Characters drift in:
    // Start: Opacity 0, x: -30px (left), y: 10px (down slightly), rotateY: 90deg? 
    // Let's keep it 2D but "feathery".
    // Rotate slightly, scale up from 0.8?
    
    style.opacity = smoothP;
    const inv = 1 - smoothP;
    
    // Position
    const x = -40 * inv; 
    const y = 10 * inv; 
    const r = -15 * inv; // Rotate from -15deg to 0
    const s = 0.8 + (0.2 * smoothP); // Scale 0.8 to 1
    
    style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`;
    style.filter = `blur(${8 * inv}px)`; // Start blurry
    
  } else if (mode === "out") {
    // Fade Out (0 -> 1 progress where 0 is start of fade out)
    // Wind blows to Right.
    // Characters drift away:
    // End: Opacity 0, x: 40px, y: -15px (up), rotate: 15deg
    
    style.opacity = 1 - smoothP;
    
    // Position
    const x = 50 * smoothP;
    const y = -15 * smoothP; // Lift up like a feather
    const r = 10 * smoothP;
    const s = 1 - (0.1 * smoothP); // Slight scale down
    
    style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`;
    style.filter = `blur(${8 * smoothP}px)`;
  }

  return <span style={style}>{char}</span>;
};
