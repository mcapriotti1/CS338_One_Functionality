import Paragraph from "./Paragraph";

export default function EssayViewer({ paragraphs, feedbacks }) {
  return (
    <div>
      {paragraphs.map((para, i) => (
        <Paragraph
          key={i}
          para={para}
          feedback={feedbacks[i]}
          index={i}
        />
      ))}
    </div>
  );
}