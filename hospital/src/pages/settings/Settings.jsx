import { BellRing, Clock3, Hospital, Save, Settings2, Workflow } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [settings, setSettings] = useState({
    hospitalName: "City Hospital",
    consultationTime: 15,
    openingTime: "08:00",
    closingTime: "17:00",
    enableNotifications: true,
    autoQueue: true,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    console.log("Saved Settings:", settings);
  };

  return (
    <div className="resource-page">
      <section className="resource-hero settings">
        <div className="resource-copy">
          <span className="eyebrow">Configuration</span>
          <h1>Hospital settings arranged like a real admin workspace.</h1>
          <p>Control consultation defaults, queue automation, opening hours, and notifications.</p>
        </div>

        <div className="settings-visual">
          <Settings2 size={36} />
          <strong>System ready</strong>
          <span>Queue automation enabled</span>
        </div>
      </section>

      <section className="form-layout settings-layout">
        <div className="form-card">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Core settings</span>
              <h2>Hospital defaults</h2>
            </div>
            <Hospital size={26} />
          </div>

          <div className="form-grid">
            <Field icon={Hospital} label="Hospital Name">
              <input name="hospitalName" value={settings.hospitalName} onChange={handleChange} />
            </Field>

            <Field icon={Clock3} label="Default Consultation Time">
              <input type="number" name="consultationTime" value={settings.consultationTime} onChange={handleChange} />
            </Field>

            <Field icon={Clock3} label="Opening Time">
              <input type="time" name="openingTime" value={settings.openingTime} onChange={handleChange} />
            </Field>

            <Field icon={Clock3} label="Closing Time">
              <input type="time" name="closingTime" value={settings.closingTime} onChange={handleChange} />
            </Field>
          </div>

          <div className="toggle-grid">
            <Toggle icon={BellRing} label="Enable Notifications" name="enableNotifications" checked={settings.enableNotifications} onChange={handleChange} />
            <Toggle icon={Workflow} label="Auto Queue Assignment" name="autoQueue" checked={settings.autoQueue} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button onClick={handleSave} className="primary-action">
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ icon: Icon, label, children }) {
  return (
    <label className="clinical-field">
      <span>
        <Icon size={17} />
        {label}
      </span>
      {children}
    </label>
  );
}

function Toggle({ icon: Icon, label, name, checked, onChange }) {
  return (
    <label className="setting-toggle">
      <span>
        <Icon size={20} />
        {label}
      </span>
      <input type="checkbox" name={name} checked={checked} onChange={onChange} />
    </label>
  );
}
