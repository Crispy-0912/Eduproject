import Navbar from "./Navbar";
import Posts from "./Posts";
import "../styles/home.css";

const Home = ({ searchTerm }) => {
  // Dummy profiles (frontend only)
  const profiles = [
    { id: 1, name: "Crispy", role: "Frontend Developer" },
    { id: 2, name: "Anjali", role: "Backend Developer" },
    { id: 3, name: "Rahul", role: "Full Stack Developer" },
    { id: 4, name: "Sneha", role: "UI/UX Designer" },
  ];

  const filteredProfiles = searchTerm
    ? profiles.filter((profile) =>
        profile.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : [];

  return (
    <div className="home">
      <Navbar />

      <div className="home-layout">
        {/* LEFT SIDEBAR */}
        <div className="left-sidebar">
          <div className="profile-card">
            <h4>Crispy</h4>
            <p>Frontend Developer</p>
          </div>

          <div className="sidebar-box">
            <p>Connections</p>
            <strong>120</strong>
          </div>
        </div>

        {/* FEED */}
        <div className="feed">
          {/* 🔍 Profile Search Results */}
          {searchTerm && (
            <div className="search-results">
              {filteredProfiles.length > 0 ? (
                filteredProfiles.map((profile) => (
                  <div className="profile-result" key={profile.id}>
                    <i className="fa-solid fa-user-circle"></i>
                    <div>
                      <strong>{profile.name}</strong>
                      <p>{profile.role}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-results">No profiles found</p>
              )}
            </div>
          )}

          {/* POSTS FEED */}
          <Posts />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="right-sidebar">
          <h4>Trends</h4>
          <ul>
            <li>🚀 React trending in 2026</li>
            <li>💼 Hiring boom in India</li>
            <li>🤖 AI tools for developers</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
