"use client";
import { useState, useEffect } from "react";

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then(res => res.json())
      .then(data => setSettings(data));
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async (key: string) => {
    setSaving(true);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value: settings[key] }),
    });
    setSaving(false);
  };

  const SettingField = ({ label, settingKey, type = "text" }: { label: string, settingKey: string, type?: "text" | "textarea" }) => (
    <div className="mb-4 flex items-end space-x-4">
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {type === "text" ? (
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={settings[settingKey] || ""}
            onChange={(e) => handleChange(settingKey, e.target.value)}
          />
        ) : (
          <textarea
            className="w-full p-2 border rounded"
            value={settings[settingKey] || ""}
            onChange={(e) => handleChange(settingKey, e.target.value)}
            rows={4}
          />
        )}
      </div>
      <button onClick={() => handleSave(settingKey)} disabled={saving} className="bg-black text-white px-4 py-2 rounded h-[42px]">
        Save
      </button>
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Website Settings & Content</h1>

      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-lg font-bold mb-4 border-b pb-2">Hero Section</h2>
        <SettingField label="Hero Title" settingKey="heroTitle" />
        <SettingField label="Hero Subtitle" settingKey="heroSubtitle" />
        <SettingField label="Hero Background Image URL" settingKey="heroImage" />
      </div>

      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-lg font-bold mb-4 border-b pb-2">About Us Section</h2>
        <SettingField label="About Us Title" settingKey="aboutTitle" />
        <SettingField label="About Us Content" settingKey="aboutContent" type="textarea" />
        <SettingField label="About Us Image URL" settingKey="aboutImage" />
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-bold mb-4 border-b pb-2">Contact Details</h2>
        <SettingField label="Address" settingKey="contactAddress" />
        <SettingField label="Phone" settingKey="contactPhone" />
        <SettingField label="Email" settingKey="contactEmail" />
        <SettingField label="Opening Hours" settingKey="contactHours" />
      </div>
    </div>
  );
}
