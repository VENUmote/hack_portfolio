import { useEffect, useState } from "react";

const phrases = ["Software Developer", "Computer Science Graduate", "Problem Solver"];

export default function TypingText() {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;

    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    let timeout;

    const animateText = () => {
      const phrase = phrases[phraseIndex];
      characterIndex += deleting ? -1 : 1;
      setText(phrase.slice(0, characterIndex));

      let delay = deleting ? 38 : 82;
      if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 280;
      } else if (!deleting && characterIndex === phrases[phraseIndex].length) {
        deleting = true;
        delay = 1150;
      }
      timeout = window.setTimeout(animateText, delay);
    };

    timeout = window.setTimeout(animateText, 1500);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <span className="typing-label" aria-label="Software Developer, Computer Science Graduate, Problem Solver">
      <span aria-hidden="true">{text}</span><span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
