import { useState } from "react";

import Settings from "./settings";
import Parameters from "./parameters";
import Export from "./export";
import Input from "./input";

import type {
  InputContainerProps,
  TabsProps,
  TabButtonProps,
} from "../types/component_types";
import Filters from "./filters";
import Effects from "./effects";
export default InputContainer;

function InputContainer({ tabs }: InputContainerProps) {
  const [activeTab, setActiveTab] = useState<string>("input");

  return (
    <div id="inputContainer">
      <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === "input" && <Input />}
      {activeTab === "filters" && <Filters />}
      {activeTab === "effects" && <Effects />}
      {activeTab === "parameters" && <Parameters />}
      {activeTab === "export" && <Export />}
      {activeTab === "settings" && <Settings />}
    </div>
  );
}

function Tabs({ tabs, activeTab, setActiveTab }: TabsProps) {
  return (
    <div id="tabs">
      {tabs.map((tabName) => (
        <TabButton
          key={tabName.id}
          name={tabName.name}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      ))}
    </div>
  );
}

function TabButton({ name, activeTab, setActiveTab }: TabButtonProps) {
  return (
    <button
      className="TabButton"
      role="tab"
      aria-selected={activeTab === name}
      onClick={() => setActiveTab(name)}
    >
      {name.charAt(0).toUpperCase() + name.slice(1)}
    </button>
  );
}
