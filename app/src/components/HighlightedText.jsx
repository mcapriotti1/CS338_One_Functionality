export default function HighlightedText({ text, issues, onClickHighlight }) {
  if (!issues || issues.length === 0) return text;

  let parts = [text];

  issues.forEach(issue => {
    if (!issue.quote) return;

    parts = parts.flatMap((part, i) => {
      if (typeof part !== "string") return part;

      const split = part.split(issue.quote);
      if (split.length === 1) return part;

      return split.flatMap((s, idx) =>
        idx < split.length - 1
          ? [
              s,
              <span
                key={`${issue.quote}-${idx}`}
                className="highlight"
                onClick={() => onClickHighlight(issue.comment || "No comment")}
              >
                {issue.quote}
              </span>
            ]
          : [s]
      );
    });
  });

  return parts;
}