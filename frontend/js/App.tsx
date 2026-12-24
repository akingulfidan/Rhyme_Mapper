import {
  ThemeProvider,
  InputProvider,
  GraphProvider,
} from "./components/context";
import RhymeGraphComponent from "./components/graph";
import InputContainer from "./components/tabs";

function App() {
  const tabs = [
    { id: 0, name: "input" },
    { id: 1, name: "filters" },
    { id: 2, name: "effects" },
    { id: 3, name: "parameters" },
    { id: 4, name: "export" },
    { id: 5, name: "settings" },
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
