import { useState } from "react";
import "../styles/Network.css";

export default function Network() {
  const [search, setSearch] = useState("");

  const [following, setFollowing] = useState([
    { id: 1, name: "Ananya", role: "Frontend Developer", mutual: 3 },
    { id: 2, name: "Rahul", role: "Data Analyst", mutual: 1 },
    { id: 3, name: "Priya", role: "React Developer", mutual: 4 },
  ]);

  const [followers, setFollowers] = useState([
    { id: 4, name: "Sneha", role: "UI/UX Designer", mutual: 2 },
    { id: 5, name: "Rohit", role: "Java Developer", mutual: 1 },
  ]);

  const [suggestions, setSuggestions] = useState([
    { id: 6, name: "Arjun", role: "ML Engineer", mutual: 4 },
    { id: 7, name: "Kiran", role: "Backend Developer", mutual: 1 },
    { id: 8, name: "Divya", role: "AI Intern", mutual: 3 },
    { id: 9, name: "Nikhil", role: "Full Stack Developer", mutual: 6 },
  ]);

  const filterUsers = (list) =>
    list.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  const follow = (user) => {
    setSuggestions(suggestions.filter((u) => u.id !== user.id));
    setFollowing([...following, user]);
  };

  const followBack = (user) => {
    setFollowers(followers.filter((u) => u.id !== user.id));
    setFollowing([...following, user]);
  };

  const unfollow = (user) => {
    setFollowing(following.filter((u) => u.id !== user.id));
    setSuggestions([...suggestions, user]);
  };

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div className="nav-left">
          <i className="fa-brands fa-linkedin"></i>
          <span>EduLinked</span>
        </div>
        <div className="nav-right">
          <span>Crispy</span>
          <i className="fa-solid fa-user-circle"></i>
        </div>
      </div>

      {/* Page */}
      <div className="network-container">
        <input
          className="search-box"
          placeholder="Search connections..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Following */}
        <Section
          title="Following"
          users={filterUsers(following)}
          buttonText="Unfollow"
          onAction={unfollow}
          buttonClass="unfollow-btn"
        />

        {/* Followers */}
        <Section
          title="Followers"
          users={filterUsers(followers)}
          buttonText="Follow Back"
          onAction={followBack}
          buttonClass="follow-btn"
        />

        {/* Suggestions */}
        <Section
          title="People You May Know"
          users={filterUsers(suggestions)}
          buttonText="Follow"
          onAction={follow}
          buttonClass="follow-btn"
        />
      </div>
    </>
  );
}

/* Reusable Section Component */
function Section({ title, users, buttonText, onAction, buttonClass }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="card-grid">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <i className="fa-solid fa-user-circle"></i>
            <h3>{user.name}</h3>
            <p>{user.role}</p>
            <small>{user.mutual} mutual connections</small>
            <button className={buttonClass} onClick={() => onAction(user)}>
              {buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
