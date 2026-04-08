export default function PromptInput({ prompt, setPrompt }) {
  return (
    <textarea
      value={prompt}
      className="textarea"
      onChange={(e) => setPrompt(e.target.value)}
      placeholder="Paste your essay prompt here ..."
      rows={2}
    />
  );
}