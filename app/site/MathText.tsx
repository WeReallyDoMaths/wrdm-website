"use client";

import { BlockMath, InlineMath } from "react-katex";

// Renders text with $...$ inline maths, **bold**, and whole-line $$...$$ displayed maths.
export function MathLine({ text }: { text: string }) {
  const trimmed = text.trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
    return <div className="wrdm-math-block"><BlockMath math={trimmed.slice(2, -2)} /></div>;
  }
  return <p><MathInline text={text} /></p>;
}

export function MathInline({ text }: { text: string }) {
  const pieces = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {pieces.map((piece, i) => {
        if (piece.startsWith("$") && piece.endsWith("$") && piece.length > 1) {
          return <InlineMath key={i} math={piece.slice(1, -1)} />;
        }
        const bold = piece.split(/(\*\*[^*]+\*\*)/g);
        return bold.map((b, j) =>
          b.startsWith("**") && b.endsWith("**")
            ? <strong key={`${i}-${j}`}>{b.slice(2, -2)}</strong>
            : <span key={`${i}-${j}`}>{b}</span>,
        );
      })}
    </>
  );
}
