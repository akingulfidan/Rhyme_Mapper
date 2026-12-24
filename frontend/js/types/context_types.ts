import type { InstanceGraph } from "./api_types";
import type { FilterFunction, Target } from "./rhyme_graph_types";

export interface ProviderProps {
  children: React.ReactNode;
}

export interface ThemeContext {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}

export interface InputContext {
  inputText: string;
  setInputText: React.Dispatch<React.SetStateAction<string>>;
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
  effects: string[]
  setEffects: React.Dispatch<React.SetStateAction<string[]>>;
  backend: string;
  setBackend: React.Dispatch<React.SetStateAction<string>>;
}


export interface GraphContext {
  lexicon: Record<string, string[]>;
  setLexicon: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  instanceGraphs: InstanceGraph[];
  setInstanceGraphs: React.Dispatch<React.SetStateAction<InstanceGraph[]>>;
  wordArray: string[][];
  setWordArray: React.Dispatch<React.SetStateAction<string[][]>>;
  graphMode: string;
  setGraphMode: React.Dispatch<React.SetStateAction<string>>;
  graphSvgRef: React.RefObject<SVGSVGElement | null>;
  filterMap: Map<string, FilterState>;
  setFilterMap: React.Dispatch<React.SetStateAction<Map<string, FilterState>>>;
}


export type FilterState = {value: string, enabled: boolean, criterion: FilterFunction};