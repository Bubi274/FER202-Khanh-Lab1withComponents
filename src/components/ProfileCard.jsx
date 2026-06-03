import React from "react";

function ProfileCard({ profile, avatar, count, setCount, isDarkMode, setIsDarkMode }) {
  return (
    <section>
      <img src={avatar} alt="Profile" />
      <h3>Profile Details</h3>
      <p>Name: {profile.fullName}</p>
      <p>ID: {profile.studentID}</p>
      <p>Class: {profile.className}</p>
      <p>Major: {profile.major}</p>
      <h3>Hobbies</h3>
      <ul>
        {profile.hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Like is {count}
      </button>
      <button className="counter" onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </section>
  );
}

export default ProfileCard;
