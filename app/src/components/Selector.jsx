export default function Selector({ level, setLevel }) {
  return (
    <div className="level-selector">
      <label htmlFor="level">Select Level:</label>
      <select
        id="level"
        value={level}
        onChange={(e) => setLevel(e.target.value)}
        className="level-select"
      >
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </div>
  );
}