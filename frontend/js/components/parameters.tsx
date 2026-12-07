import { getGraphContext, getInputContext } from "./context";
import { InputRow } from "./ui_utils";

export default Parameters;

function Parameters() {
  return (
    <div id="parameters" className="TabContent">
      <GraphMode />
      <WindowLength />
    </div>
  );
}

function GraphMode() {
  const { graphMode, setGraphMode } = getGraphContext();

  function handleSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    setGraphMode(event.target.value);
  }

  return (
    <InputRow>
      <label htmlFor="graphMode">Graph Mode:</label>
      <select id="graphMode" value={graphMode} onChange={handleSelect}>
        <option value="linear">Linear</option>
        <option value="radial">Radial</option>
      </select>
    </InputRow>
  );
}

function WindowLength() {
  const { windowLength, setWindowLength } = getInputContext();

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setWindowLength(Number(event.target.value));
  }

  return (
    <InputRow>
      <label htmlFor="windowSize">Window Size:</label>
      <input
        type="number"
        id="windowSize"
        value={windowLength}
        min="0"
        max="80"
        onChange={handleChange}
      />
    </InputRow>
  );
}
