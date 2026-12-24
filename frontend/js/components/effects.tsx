import type { EffectProps } from "../types/component_types";
import { getInputContext } from "./context";
import { InputRow } from "./ui_utils";

export default Effects;

function Effects() {
  const { effects, setEffects } = getInputContext();

  return (
    <div id="effects" className="TabContent">
      <Effect
        name="Perfect Rhyme"
        effect="perfectRhyme"
        effects={effects}
        setEffects={setEffects}
      ></Effect>
    </div>
  );
}

function Effect({ name, effect, effects, setEffects } : EffectProps) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const checked = event.target.checked;

    setEffects((previousEffects) =>
      checked
        ? previousEffects.includes(effect)
          ? previousEffects
          : [...previousEffects, effect]
        : previousEffects.filter((item) => item !== effect),
    );
  }

  return (
    <InputRow>
      <input
        id={effect}
        type="checkbox"
        className="Checkbox"
        checked={effects.includes(effect)}
        onChange={handleChange}
      ></input>
      <label htmlFor={effect}>{name}</label>
    </InputRow>
  );
}
