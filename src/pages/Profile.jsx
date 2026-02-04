import { useState } from "react";
import EditProfileModal from "./EditProfileModal";
import PostCard from "./PostCard";
import "../styles/profile.css";

const Profile = () => {
  const [showEdit, setShowEdit] = useState(false);

  const [user, setUser] = useState({
    name: "Shaik Khasimbee",
    headline: "Student at Vignan's LARA Institute of Technology & Science",
    location: "Guntur, Andhra Pradesh, India",
    about:
      "MERN stack developer passionate about building scalable social media platforms.",
    skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
    education: [
      {
        college: "Vignan's LARA Institute of Technology & Science",
        degree: "B.Tech - Computer Science",
        year: "2022 - 2026",
      },
    ],
    followers: 21,
    following: 12,
    profilePic: null,
  });

  const posts = [
    { id: 1, text: "Built a LinkedIn-style profile page using React 💙" },
    { id: 2, text: "Working on MERN social media project 🚀" },
  ];

  const handleProfilePic = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUser((prev) => ({
        ...prev,
        profilePic: URL.createObjectURL(file),
      }));
    }
  };

  return (
    <div className="profile-page">
      {/* Cover */}
      <div className="profile-cover" />

      {/* Profile Card */}
      <div className="profile-card">
        {/* Profile Pic */}
        <div className="profile-pic">
          {user.profilePic ? (
            <img src={user.profilePic} alt="profile" />
          ) : (
            <span>{user.name.charAt(0)}</span>
          )}
          <input type="file" onChange={handleProfilePic} />
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <h2>{user.name}</h2>
          <p className="headline">{user.headline}</p>
          <p className="location">{user.location}</p>

          <div className="follow-stats">
            <span>{user.followers} Followers</span>
            <span>{user.following} Following</span>
          </div>

          <div className="profile-actions">
            <button className="primary-btn">Open to</button>
            <button className="secondary-btn" onClick={() => setShowEdit(true)}>
              Edit profile
            </button>
          </div>
        </div>
      </div>

      {/* Profile Sections */}
      <div className="profile-sections">
        {/* About */}
        <section>
          <h3>About</h3>
          <p>{user.about}</p>
        </section>

        {/* Skills */}
        <section>
          <h3>Skills</h3>
          <div className="skills">
            {user.skills.map((skill) => (
              <span key={skill} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h3>Education</h3>
          {user.education.map((edu, i) => (
            <div key={i} className="education-item">
              <strong>{edu.college}</strong>
              <p>
                {edu.degree} · {edu.year}
              </p>
            </div>
          ))}
        </section>

        {/* Posts */}
        <section>
          <h3>Posts</h3>
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>

      {/* Edit Profile Modal */}
      {showEdit && (
        <EditProfileModal
          user={user}
          setUser={setUser}
          onClose={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default Profile;
