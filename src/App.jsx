import { useState } from "react";
import avatar from "./assets/vite.svg";
import "./App.css";
import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import Footer from "./components/Footer";

const profile = {
  fullName: "Tran Dinh Khanh",
  studentID: "HE204597",
  className: "SE2004",
  major: "Computer Science",
  hobbies: ["Reading", "Swimming", "Coding"],
};

function App() {
  const [isOnline, setIsOnline] = useState(false);
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="App">
      <Header />
      <ProfileCard
        profile={profile}
        avatar={avatar}
        count={count}
        setCount={setCount}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
      <button className="online-status" onClick={() => setIsOnline(!isOnline)}>
        {isOnline ? "Go Offline" : "Go Online"}
      </button>
      <Footer isOnline={isOnline} />
    </div>
  );
}

export default App;
