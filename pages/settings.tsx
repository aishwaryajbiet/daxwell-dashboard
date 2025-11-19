import { useState } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("Aishwarya");
  const [email, setEmail] = useState("aishwarya@example.com");
  const [darkMode, setDarkMode] = useState(false);

  function saveSettings() {
    alert("Settings saved!");
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      <div className="bg-white shadow rounded-xl p-6 max-w-xl space-y-6">

        {/* Profile Section */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Profile</h3>

          <label className="block mb-2 text-gray-600">Name</label>
          <input
            className="w-full border p-3 rounded mb-4"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="block mb-2 text-gray-600">Email</label>
          <input
            className="w-full border p-3 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Preferences */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preferences</h3>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="h-5 w-5"
            />
            <span>Enable Dark Mode</span>
          </label>
        </div>

        {/* Save Button */}
        <button
          onClick={saveSettings}
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}
