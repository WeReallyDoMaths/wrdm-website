"use client";

import Image from "next/image";
import { useState } from "react";

import { checkAnswer, type Mark } from "./checkAnswer";
import { MathInline, MathLine } from "./MathText";
import { units, type AnswerBox, type QuestionPart } from "./units";

function AnswerInput({ box, id, value, onChange, mark }: {
  box: AnswerBox; id: string; value: string; onChange: (v: string) => void; mark?: Mark;
}) {
  const state = mark === "correct" ? " is-correct" : mark === "incorrect" ? " is-wrong" : "";
  return (
    <label className={`wrdm-answer${state}`} htmlFor={id}>
      {box.label && <span className="wrdm-answer-label"><MathInline text={box.label} /></span>}
      {box.spec.kind === "choice" ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose…</option>
          {box.spec.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input id={id} type="text" inputMode="text" autoComplete="off" spellCheck={false}
          value={value} placeholder={box.hint ?? "Your answer"} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function Part({ part, qid }: { part: QuestionPart; qid: string }) {
  const [values, setValues] = useState<string[]>(part.answers.map(() => ""));
  const [marks, setMarks] = useState<(Mark | undefined)[]>(part.answers.map(() => undefined));
  const [attempted, setAttempted] = useState(false);
  const [showScheme, setShowScheme] = useState(false);
  const checkable = part.answers.length > 0;
  const allCorrect = checkable && marks.every((m) => m === "correct");
  const anyUnreadable = marks.some((m) => m === "unreadable");

  function check() {
    setMarks(part.answers.map((box, i) => checkAnswer(values[i], box.spec)));
    setAttempted(true);
  }

  return (
    <div className="wrdm-part">
      <div className="wrdm-part-prompt">
        <span className="wrdm-part-label">({part.label})</span>
        <span><MathInline text={part.prompt} /></span>
      </div>

      {checkable && (
        <form className="wrdm-answer-row" onSubmit={(e) => { e.preventDefault(); check(); }}>
          {part.answers.map((box, i) => (
            <AnswerInput key={i} box={box} id={`${qid}-${part.label}-${i}`} value={values[i]} mark={marks[i]}
              onChange={(v) => {
                setValues((old) => old.map((x, j) => (j === i ? v : x)));
                setMarks((old) => old.map((m, j) => (j === i ? undefined : m)));
              }} />
          ))}
          <button type="submit" className="wrdm-button wrdm-primary wrdm-check">Check</button>
        </form>
      )}

      {attempted && (
        <p className={`wrdm-feedback${allCorrect ? " is-correct" : ""}`} role="status">
          {allCorrect
            ? "Correct. Well done!"
            : anyUnreadable
              ? "I couldn't read one of your answers. Type a number like 21.7 or an exact form like 25√3/2 or 24g/13."
              : "Not quite. Wrong answer? Good, now find out why: check your working and try again, or open the mark scheme."}
        </p>
      )}

      {!checkable && (
        <p className="wrdm-feedback-note">Write your answer on paper, then compare it with the mark scheme.</p>
      )}

      {(attempted || !checkable) && (
        <button type="button" className="wrdm-scheme-toggle" aria-expanded={showScheme} onClick={() => setShowScheme((s) => !s)}>
          {showScheme ? "Hide the mark scheme" : "Show the mark scheme"}
        </button>
      )}
      {checkable && !attempted && <p className="wrdm-feedback-note">Have a go before you peek: check your answer to unlock the mark scheme.</p>}

      {showScheme && (
        <div className="wrdm-scheme">
          {part.markScheme.map((line, i) => <MathLine key={i} text={line} />)}
        </div>
      )}
    </div>
  );
}

export default function UnitPractice({ slug }: { slug: string }) {
  const unit = units.find((u) => u.slug === slug);
  if (!unit) return null;
  return (
    <div className="wrdm-questions">
      {unit.questions.map((q) => (
        <article key={q.number} id={`question-${q.number}`} className="wrdm-question">
          <header className="wrdm-question-head">
            <span>Question {q.number}</span>
            {q.challenge && <span className="wrdm-challenge">Challenge</span>}
            <span className="wrdm-question-title">{q.title}</span>
          </header>
          <div className="wrdm-question-body">
            <div className="wrdm-question-stem">
              {q.stem.map((s, i) => <MathLine key={i} text={s} />)}
              <p className="wrdm-g-note">Take <MathInline text="$g = 9.8\ \mathrm{m\,s^{-2}}$" />. Answers to 2 or 3 s.f. or exact forms are accepted.</p>
            </div>
            <div className="wrdm-question-diagram">
              <Image src={q.diagram.src} alt={q.diagram.alt} width={q.diagram.width} height={q.diagram.height} sizes="(max-width: 899px) 90vw, 360px" />
            </div>
          </div>
          {q.setup && (
            <details className="wrdm-setup">
              <summary>Need a start? Show the set-up</summary>
              <div>{q.setup.map((s, i) => <MathLine key={i} text={s} />)}</div>
            </details>
          )}
          {q.parts.map((part) => <Part key={part.label} part={part} qid={`q${q.number}`} />)}
        </article>
      ))}
    </div>
  );
}
