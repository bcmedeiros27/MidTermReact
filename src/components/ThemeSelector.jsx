import { useTheme } from '../context/ThemeContext';

export default function ThemeSelector() {
  const { themeName, setThemeName } = useTheme();

  return (
    <select value={themeName} onChange={(e) => setThemeName(e.target.value)}>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="amazon">Amazon</option>
    </select>
  );
}