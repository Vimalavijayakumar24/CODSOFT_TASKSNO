import React, { useEffect, useState } from "react";

import { User, Bell, Shield, Moon, Save, Pencil, X } from "lucide-react";

import { useFiles } from "../context/FileContext";

function Settings() {
  const { profile, updateProfile } = useFiles();

  const [darkMode, setDarkMode] = useState(true);

  const [notifications, setNotifications] = useState(true);

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(profile.name);

  const [email, setEmail] = useState(profile.email);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setEmail(profile.email);
  }, [profile]);

  useEffect(() => {
    const settings = JSON.parse(
      localStorage.getItem("cloudvault-settings") || "{}",
    );

    setDarkMode(settings.darkMode ?? true);

    setNotifications(settings.notifications ?? true);
  }, []);

  const saveProfile = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please enter both name and email.");
      return;
    }

    updateProfile({
      name: name.trim(),
      email: email.trim(),
    });

    setEditing(false);
    showSaved();
  };

  const saveSettings = () => {
    localStorage.setItem(
      "cloudvault-settings",
      JSON.stringify({
        darkMode,
        notifications,
      }),
    );

    showSaved();
  };

  const showSaved = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">PREFERENCES</p>

          <h1>Settings</h1>

          <p>Manage your CloudVault account and preferences.</p>
        </div>
      </div>

      <div className="settings-grid">
        {/* ACCOUNT */}

        <div className="settings-card">
          <div className="settings-title">
            <User size={22} />

            <div>
              <h3>Account</h3>
              <p>Your account information</p>
            </div>
          </div>

          {!editing ? (
            <>
              <div className="setting-item">
                <span>Name</span>
                <strong>{profile.name}</strong>
              </div>

              <div className="setting-item">
                <span>Email</span>
                <strong>{profile.email}</strong>
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={() => setEditing(true)}
                style={{
                  marginTop: "18px",
                }}
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            </>
          ) : (
            <div
              style={{
                marginTop: "20px",
              }}
            >
              <label>Name</label>

              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px",
                  marginTop: "7px",
                  marginBottom: "15px",
                  borderRadius: "9px",
                  border: "1px solid #2b3955",
                  background: "#0f172a",
                  color: "white",
                }}
              />

              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px",
                  marginTop: "7px",
                  marginBottom: "15px",
                  borderRadius: "9px",
                  border: "1px solid #2b3955",
                  background: "#0f172a",
                  color: "white",
                }}
              />

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                }}
              >
                <button
                  type="button"
                  className="primary-button"
                  onClick={saveProfile}
                >
                  <Save size={16} />
                  Save Profile
                </button>

                <button
                  type="button"
                  className="more-button"
                  onClick={() => setEditing(false)}
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* NOTIFICATIONS */}

        <div className="settings-card">
          <div className="settings-title">
            <Bell size={22} />

            <div>
              <h3>Notifications</h3>
              <p>Control your notifications</p>
            </div>
          </div>

          <div className="toggle-row">
            <div>
              <strong>Email Notifications</strong>

              <span>Receive updates about your files.</span>
            </div>

            <button
              type="button"
              className={`toggle ${notifications ? "active" : ""}`}
              onClick={() => setNotifications(!notifications)}
            >
              <span />
            </button>
          </div>
        </div>

        {/* APPEARANCE */}

        <div className="settings-card">
          <div className="settings-title">
            <Moon size={22} />

            <div>
              <h3>Appearance</h3>
              <p>Customize your interface</p>
            </div>
          </div>

          <div className="toggle-row">
            <div>
              <strong>Dark Mode</strong>

              <span>Use the dark CloudVault interface.</span>
            </div>

            <button
              type="button"
              className={`toggle ${darkMode ? "active" : ""}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <span />
            </button>
          </div>
        </div>

        {/* SECURITY */}

        <div className="settings-card">
          <div className="settings-title">
            <Shield size={22} />

            <div>
              <h3>Privacy & Security</h3>

              <p>Protect your CloudVault account</p>
            </div>
          </div>

          <div className="security-item">
            <span>Two-factor authentication</span>

            <span className="status">Enabled</span>
          </div>

          <div className="security-item">
            <span>Storage encryption</span>

            <span className="status">Active</span>
          </div>
        </div>
      </div>

      <div className="settings-save">
        <button type="button" className="primary-button" onClick={saveSettings}>
          <Save size={17} />
          Save Settings
        </button>

        {saved && (
          <span className="saved-message">Changes saved successfully ✓</span>
        )}
      </div>
    </div>
  );
}

export default Settings;
