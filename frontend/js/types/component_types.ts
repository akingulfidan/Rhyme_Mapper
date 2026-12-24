import type { FilterState } from "./context_types";
import type { FilterFunction, FilterGenerator } from "./rhyme_graph_types";

export interface InputContainerProps {
  tabs: Tab[];
}

export interface InputRowProps {
  children: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

export interface TabButtonProps {
  name: string;
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

export interface Tab {
  id: number;
  name: string;
}

export interface FilterProps {
  filterFunction: FilterGenerator;
  id: string;
  type: string;
  label: string;
  min: string;
  max: string;
  initalValue: string;
  filterMap: Map<string, FilterState>;
  setFilterMap: React.Dispatch<React.SetStateAction<Map<string, FilterState>>>;
}

export interface FilterEnableCheckBoxProps {
  id: string;
  filterMap: Map<string, FilterState>;
  setFilterMap: React.Dispatch<React.SetStateAction<Map<string, FilterState>>>;
}

export interface EffectProps {
  name: string;
  effect: string;
  effects: string[];
  setEffects: React.Dispatch<React.SetStateAction<string[]>>;
}