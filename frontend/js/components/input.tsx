import CodeMirror from "@uiw/react-codemirror";
import { EditorView } from "@codemirror/view";
import { createTheme } from "@uiw/codemirror-themes";
import { getGraphContext, getInputContext } from "./context";
import { useEffect, useState } from "react";
import type { BackendResponse } from "../types/api_types";

export default Input;

function Input() {
  return (
    <div id="input" className="TabContent">
      <LanguageSelect />
      <TextInput />
      <GenerateButton />
    </div>
  );
}

function TextInput() {
  const { inputText, setInputText } = getInputContext();

  function handleChange(
    value: string,
    setInputText: React.Dispatch<React.SetStateAction<string>>,
  ) {
    setInputText(value);
  }

  return (
    <CodeMirror
      basicSetup={{
        lineNumbers: true,
        highlightActiveLine: false,
        highlightActiveLineGutter: false,
        foldGutter: false,
        autocompletion: false,
        bracketMatching: false,
        closeBrackets: false,
      }}
      theme={EditorTheme}
      height="86dvh"
      value={inputText}
      extensions={[EditorView.lineWrapping]}
      onChange={(value) => handleChange(value, setInputText)}
    />
  );
}

function LanguageSelect() {
  const { language, setLanguage } = getInputContext();
  const [languageList, setLanguageList] = useState<Record<string, string>>({});

  useEffect(() => {
    let ignore = false;

    async function fetchLanguages() {
      const lang_response = await fetch("/api/lang");
      const languages = await lang_response.json();

      if (!ignore) {
        setLanguageList(languages);
        if (language === ""){
          setLanguage(Object.keys(languages)[0]!);
        }
      }
    }

    fetchLanguages();

    return () => {
      ignore = true;
    };
    
  }, []);

  function handleSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    setLanguage(event.target.value);
  }

  return (
    <select id="language" value={language} onChange={handleSelect}>
      {Object.entries(languageList).map(([code, language]) => (
        <option key={code} value={code}>
          {language}
        </option>
      ))}
    </select>
  );
}

function GenerateButton() {
  const { inputText, language, backend, effects } = getInputContext();
  const { setLexicon, setInstanceGraphs, setWordArray } = getGraphContext();

  async function handleClick() {
      let response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          selected_lang: language,
          input_text: inputText,
          effects: effects,
          backend: backend
        }),
      });
      if (!response.ok) {
        throw new Error(`[GenerateButton] Request failed: ${response.status}`);
      }

      const data: BackendResponse = await response.json();
      console.log(data)
      
      setLexicon(data.lexicon);
      setInstanceGraphs(data.instanceGraphs);
      setWordArray(data.wordArray);    
  }

  return (
    <button id="GenerateButton" onClick={handleClick}>
      Generate
    </button>
  );
}

const EditorTheme = createTheme({
  theme: "dark",
  settings: {
    background: "var(--secondary)",
    backgroundImage: "",
    selection: "#036dd626",
    selectionMatch: "#036dd626",
    lineHighlight: "#8a91991a",
    gutterBackground: "var(--accent)",
    gutterForeground: "var(--text_color)",
    fontFamily: "suse",
    gutterBorder: "transparent",
  },
  styles: [],
});
