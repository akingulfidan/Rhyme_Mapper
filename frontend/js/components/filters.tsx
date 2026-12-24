import { useEffect } from "react";
import { getGraphContext } from "./context";
import { max_length_filter, min_length_filter } from "./filter_functions";
import type {
  FilterEnableCheckBoxProps,
  FilterProps,
} from "../types/component_types";
import { InputRow } from "./ui_utils";

export default Filters;

function Filters() {
  const { filterMap, setFilterMap, instanceGraphs } = getGraphContext();
  const maxPathLength = Math.max(
    ...instanceGraphs.map((InstanceGraph) => InstanceGraph.edges.length),
  ); // Determine the max path length

  return (
    <div id="filters" className="TabContent">
      <Filter
        filterFunction={min_length_filter}
        id="MinLength"
        label="Min Length Filter"
        type="range"
        min="0"
        max={String(maxPathLength)}
        initalValue="0"
        filterMap={filterMap}
        setFilterMap={setFilterMap}
      />
      <Filter
        filterFunction={max_length_filter}
        id="MaxLength"
        label="Max Length Filter"
        type="range"
        min="0"
        max={String(maxPathLength)}
        initalValue="0"
        filterMap={filterMap}
        setFilterMap={setFilterMap}
      />
    </div>
  );
}

function Filter({
  filterFunction,
  id,
  label,
  type,
  min,
  max,
  initalValue,
  filterMap,
  setFilterMap,
}: FilterProps) {
  useEffect(() => {
    setFilterMap((previousState) => {
      if (previousState.has(id)) return previousState;

      const nextState = new Map(previousState);

      nextState.set(id, {
        value: initalValue,
        enabled: false,
        criterion: filterFunction(Number(initalValue)),
      });

      return nextState;
    });
  }, [id, initalValue, filterFunction, setFilterMap]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newValue = event.target.value;

    setFilterMap((previousState) => {
      const nextState = new Map(previousState);
      const state = nextState.get(id);

      if (!state) {
        throw new Error(`[Filter ${id}] State is undefined`);
      }

      if (state.enabled) {
        const newCriterion = filterFunction(Number(newValue));

        nextState.set(id, {
          ...state,
          criterion: newCriterion,
          value: newValue,
        });
      } else {
        nextState.set(id, {
          ...state,
          value: newValue,
        });
      }

      return nextState;
    });
  }

  return (
    <InputRow>
      <FilterEnableCheckBox
        id={id}
        filterMap={filterMap}
        setFilterMap={setFilterMap}
      />
      <label htmlFor={id}>
        {" "}
        {label + ": " + (filterMap.get(id)?.value ?? initalValue)}
      </label>
      <input
        id={id}
        type={type}
        min={min}
        max={max}
        value={filterMap.get(id)?.value ?? initalValue}
        onChange={handleChange}
      />
    </InputRow>
  );
}

function FilterEnableCheckBox({
  id,
  filterMap,
  setFilterMap,
}: FilterEnableCheckBoxProps) {
  const checkBoxId = "Enable" + id;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const checked = event.target.checked;

    setFilterMap((previousMap) => {
      const nextMap = new Map(previousMap);
      const state = nextMap.get(id);

      if (!state) {
        throw new Error(
          `[FilterEnableCheckBox ${checkBoxId}] State is undefined`,
        );
      }

      nextMap.set(id, {
        ...state,
        enabled: checked,
      });

      return nextMap;
    });
  }

  return (
    <input
      type="checkbox"
      id={checkBoxId}
      className="Checkbox"
      onChange={handleChange}
      checked={filterMap.get(id)?.enabled ?? false}
    />
  );
}
