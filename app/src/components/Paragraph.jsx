import { useState, useEffect } from "react";
import HighlightedText from "./HighlightedText";

export default function Paragraph({ para, feedback, index, evaluateParagraph, level }) {
  const [activeComment, setActiveComment] = useState(""); // clicked comment
  const [loading, setLoading] = useState(false);

  const score = feedback?.score;

  function getScoreClass(score) {
    if (score >= 80) return "good";
    if (score >= 50) return "mid";
    return "bad";
  }

  useEffect(() => {
    setActiveComment("");
  }, [para, feedback]);

  async function handleEvaluate() {
    setLoading(true);
    await evaluateParagraph(para, index, level);
    setLoading(false);
  }

  return (
    <div className="paragraph">
      <div className="paragraph-header">
        <div>Paragraph {index + 1}</div>
        <div className={`score ${getScoreClass(score)}`}>
          {score ?? "N/A"}
        </div>
        <button onClick={handleEvaluate} disabled={loading}>
          {loading ? "Evaluating..." : "Evaluate"}
        </button>
      </div>

      {activeComment && (
        <div className="comment-box">
          {activeComment}
        </div>
      )}

      <p>
        <HighlightedText
          text={para}
          issues={feedback?.issues}
          onClickHighlight={(comment) => setActiveComment(comment)}
        />
      </p>
    </div>
  );
}