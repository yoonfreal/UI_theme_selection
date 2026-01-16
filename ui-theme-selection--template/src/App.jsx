import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";
import { useSettings } from "./context/SettingsContext";

const App = () => {
  const { theme } = useSettings();

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
};

export default App;