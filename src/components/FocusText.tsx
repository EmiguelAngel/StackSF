interface FocusTextProps {
  readonly text: string;
  readonly accentText?: string;
  readonly immediate?: boolean;
  readonly baseDelayMs?: number;
  readonly stepMs?: number;
}

export function FocusText({
  text,
  accentText,
  immediate = false,
  baseDelayMs = 0,
  stepMs = 55,
}: FocusTextProps) {
  const mainWords = text.trim().split(/\s+/);
  const accentWords = accentText ? accentText.trim().split(/\s+/) : [];
  const totalMain = mainWords.length;

  const renderWord = (
    word: string,
    index: number,
    isAccent: boolean,
    addTrailingSpace: boolean,
  ) => {
    const cappedIndex = Math.min(index, 9);
    const delay = baseDelayMs + cappedIndex * stepMs;

    return (
      <span key={`${isAccent ? "a" : "m"}-${index}-${word}`}>
        <span
          style={
            immediate
              ? { animationDelay: `${delay}ms` }
              : { transitionDelay: `${delay}ms` }
          }
          className={`${
            immediate ? "inline-block animate-word-focus" : "focus-word"
          } ${isAccent ? "text-copper-text" : ""}`}
        >
          {word}
        </span>
        {addTrailingSpace ? " " : null}
      </span>
    );
  };

  return (
    <>
      {mainWords.map((word, idx) =>
        renderWord(
          word,
          idx,
          false,
          idx < totalMain - 1 || accentWords.length > 0,
        ),
      )}
      {accentWords.map((word, idx) =>
        renderWord(
          word,
          totalMain + idx,
          true,
          idx < accentWords.length - 1,
        ),
      )}
    </>
  );
}
