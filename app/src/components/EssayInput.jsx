export default function EssayInput({ essay, setEssay }) {
  return (
    <textarea
      value={essay}
      onChange={(e) => setEssay(e.target.value)}
      placeholder="Paste your essay here ..."
      rows={10}
    />
  );
}