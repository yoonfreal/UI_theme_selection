import { useSettings } from "../context/SettingsContext";

const SettingsPanel = () => {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  } = useSettings();

  return (
    <div className="card">
      <h2 className="section-title">Settings</h2>

      {/* Theme */}
      <div>
        <p><strong>Theme</strong></p>
        <button
          className="btn-light"
          onClick={() => setTheme("light")}
          disabled={theme === "light"}
        >
          Light
        </button>
        <button
          className="btn-dark"
          onClick={() => setTheme("dark")}
          disabled={theme === "dark"}
        >
          Dark
        </button>
      </div>

      <br />

      {/* Language */}
      <div>
        <p><strong>Language</strong></p>
        <button
          className="btn-primary"
          onClick={() => setLanguage("en")}
          disabled={language === "en"}
        >
          EN
        </button>
        <button
          className="btn-primary"
          onClick={() => setLanguage("th")}
          disabled={language === "th"}
        >
          TH
        </button>
      </div>

      <br />

      <button onClick={resetSettings} className="btn-dark">
        Reset to Default
      </button>
    </div>
  );
};

export default SettingsPanel;