import { InputRow } from "./ui_utils";
import { useTheme } from "./context";

export default Settings;

function Settings() {
  return (
    <div id="settings" className="TabContent">
      <ThemeSelect />
    </div>
  );
}

function ThemeSelect() {
  const { theme, setTheme } = useTheme();

  function handleSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    setTheme(event.target.value);
  }

  return (
    <InputRow>
      <label htmlFor="theme">Theme:</label>
      <select id="theme" value={theme} onChange={handleSelect}>
        <option value="system">System</option>
        <option value="dark">Dark</option>
        <option value="light">Light</option>
      </select>
    </InputRow>
  );
}
