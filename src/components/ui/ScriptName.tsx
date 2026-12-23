/**
 * Text set in the script font (Great Vibes) with every capital that starts a
 * word drawn in the display serif instead. Great Vibes draws some capitals,
 * its "A" above all, so they read as small letters; this keeps names such as
 * "Vivek & Amisha" clearly capitalised. Use it inside an element that already
 * has `font-script`.
 */
export default function ScriptName({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((word, i) =>
        /^\p{Lu}/u.test(word) ? (
          <span key={i}>
            <span className="font-display font-semibold italic">{word.charAt(0)}</span>
            {word.slice(1)}
          </span>
        ) : (
          word
        ),
      )}
    </>
  );
}
