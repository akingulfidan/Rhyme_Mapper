import { createContext, useContext, useState, useEffect, useRef } from "react";

import type {
  ProviderProps,
  ThemeContext,
  InputContext,
  GraphContext,
  FilterState,
} from "../types/context_types";
import type { InstanceGraph } from "../types/api_types";

const ThemeContext = createContext<ThemeContext | undefined>(undefined);

export function ThemeProvider({ children }: ProviderProps) {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    if (theme === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContext {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("[useTheme] useTheme must be used within an InputProvider");
  }
  return context;
}

const InputContext = createContext<InputContext | undefined>(undefined);

export function InputProvider({ children }: ProviderProps) {
  const [inputText, setInputText] = useState("Enter text to analyse here...");
  const [language, setLanguage] = useState("");
  const [effects, setEffects] = useState<string[]>([]);
  const [backend, setBackend] = useState("espeak");

  return (
    <InputContext.Provider
      value={{
        inputText,
        setInputText,
        language,
        setLanguage,
        effects,
        setEffects,
        backend,
        setBackend
      }}
    >
      {children}
    </InputContext.Provider>
  );
}

export function getInputContext(): InputContext {
  const context = useContext(InputContext);
  if (!context) {
    throw new Error(
      "[getInputContext] getInputContext must be used within an InputProvider",
    );
  }
  return context;
}

const GraphContext = createContext<GraphContext | undefined>(undefined);

export function GraphProvider({ children }: ProviderProps) {
  const [lexicon, setLexicon] = useState<Record<string, string[]>>({});
  const [instanceGraphs, setInstanceGraphs] = useState<InstanceGraph[]>([]);
  const [wordArray, setWordArray] = useState<string[][]>([]);
  const [graphMode, setGraphMode] = useState<string>("linear");
  const graphSvgRef = useRef<SVGSVGElement>(null);
  const [filterMap, setFilterMap] = useState<Map<string, FilterState>>(
    new Map<string, FilterState>(),
  );

  return (
    <GraphContext.Provider
      value={{
        lexicon,
        setLexicon,
        instanceGraphs,
        setInstanceGraphs,
        wordArray,
        setWordArray,
        graphMode,
        setGraphMode,
        graphSvgRef,
        filterMap,
        setFilterMap,
      }}
    >
      {children}
    </GraphContext.Provider>
  );
}

export function getGraphContext(): GraphContext {
  const context = useContext(GraphContext);

  if (!context) {
    throw new Error(
      "[getGraphContext] getGraphContext must be used within an InputProvider",
    );
  }
  return context;
}
