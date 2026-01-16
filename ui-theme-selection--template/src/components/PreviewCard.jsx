import { useSettings } from "../context/SettingsContext";

const PreviewCard = () => {
  const { theme, language } = useSettings();

  return (
    <div className="card">
      <h2 className="section-title">Preview</h2>

      <p>
        <strong>Current Theme:</strong> {theme}
      </p>
      <p>
        <strong>Current Language:</strong> {language}
      </p>

      <hr style={{ margin: "16px 0", opacity: 0.2 }} />

      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
};

export default PreviewCard;