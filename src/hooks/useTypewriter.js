import { useEffect, useState } from "react";

/* Types each word, pauses, deletes it, then moves to the next. */
export default function useTypewriter(
  words,
  { typeSpeed = 60, deleteSpeed = 30, pause = 1600, enabled = true } = {}
) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled || !words?.length) return;
    const word = words[index % words.length];
    const atEnd = !deleting && text === word;
    const atStart = deleting && text === "";

    const delay = atEnd ? pause : atStart ? 350 : deleting ? deleteSpeed : typeSpeed;

    const timer = setTimeout(() => {
      if (atEnd) setDeleting(true);
      else if (atStart) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause, enabled]);

  return enabled ? text : words?.[0] ?? "";
}
