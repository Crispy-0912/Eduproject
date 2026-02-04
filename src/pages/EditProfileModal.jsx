import { useState, useEffect } from "react";
import "../styles/editProfileModal.css";

const EditProfileModal = ({ user, setUser, onClose }) => {
  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("");
  const [location, setLocation] = useState("");
  const [about, setAbout] = useState("");

  useEffect(() => {
    setName(user.name);
    setHeadline(user.headline);
    setLocation(user.location);
    setAbout(user.about);
  }, [user]);

  const handleSave = () => {
    setUser((prev) => ({
      ...prev,
      name,
      headline,
      location,
      about,
    }));
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Profile</h2>

        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input value={headline} onChange={(e) => setHeadline(e.target.value)} />
        <input value={location} onChange={(e) => setLocation(e.target.value)} />
        <textarea value={about} onChange={(e) => setAbout(e.target.value)} />

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
