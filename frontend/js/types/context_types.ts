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
  windowLength: number;
  setWindowLength: React.Dispatch<React.SetStateAction<number>>;
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
}


export interface GraphContext {
  lexicon: Record<string, string[]>;
  setLexicon: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  paths: Target[][];
  setPaths: React.Dispatch<React.SetStateAction<Target[][]>>;
  wordArray: string[][];
  setWordArray: React.Dispatch<React.SetStateAction<string[][]>>;
  graphMode: string;
  setGraphMode: React.Dispatch<React.SetStateAction<string>>;
  graphSvgRef: React.RefObject<SVGSVGElement | null>;
  filterMap: Map<string, FilterState>;
  setFilterMap: React.Dispatch<React.SetStateAction<Map<string, FilterState>>>;
}


export type FilterState = {value: string, enabled: boolean, criterion: FilterFunction};