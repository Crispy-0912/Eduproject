import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

import Hero from "./pages/Hero"; // EDUCONNEKT landing page
import MessagePage from "./pages/MessagePage";
import Network from "./pages/Network";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/messages" element={<MessagePage />} />
      <Route path="/network" element={<Network />} />
    </Routes>
  );
};

export default App;
