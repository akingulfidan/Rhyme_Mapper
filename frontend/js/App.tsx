import { ThemeProvider, InputProvider, GraphProvider } from "./context";
import RhymeGraphComponent from "./graph";
import InputContainer from "./tabs";

function App() {
  const tabs = [
    { id: 0, name: "input" },
    { id: 1, name: "filters" },
    { id: 2, name: "parameters" },
    { id: 3, name: "export" },
    { id: 4, name: "settings" },
  ];

  return (
    <ThemeProvider>
      <InputProvider>
        <GraphProvider>
          <RhymeGraphComponent />
          <InputContainer tabs={tabs} />
        </GraphProvider>
      </InputProvider>
    </ThemeProvider>
  );
}

export default App;
