import { getGraphContext, getInputContext } from "./context";
import { InputRow } from "./ui_utils";

export default Parameters;

function Parameters() {
  return (
    <div id="parameters" className="TabContent">
      <GraphMode />
      <SelectBackend />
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

function SelectBackend(){
  const {backend, setBackend} = getInputContext();

  function handleSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    setBackend(event.target.value);
  }

  return (
    <InputRow>
      <label htmlFor="selectBackend">Backend :</label>
      <select id="selectBackend" value={backend} onChange={handleSelect}>
        <option value="espeak">eSpeak</option>
      </select> 
    </InputRow>
  )
}


