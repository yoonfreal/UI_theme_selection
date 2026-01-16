import { useSettings } from "../context/SettingsContext";

const Header = () => {
  const { language } = useSettings();

  return (
    <div className="card">
      <h1>
        {language === "en" ? "Welcome" : "ยินดีต้อนรับ"}
      </h1>
      <p style={{ opacity: 0.7, marginTop: "6px" }}>
        {language === "en"
          ? "Customize your preferences below"
          : "ปรับแต่งการตั้งค่าของคุณด้านล่าง"}
      </p>
    </div>
  );
};

export default Header;