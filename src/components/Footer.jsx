import React from "react";

function Footer({ isOnline }) {
  return (
    <footer>
      <p>Current status: {isOnline ? "Online" : "Offline"}</p>
    </footer>
  );
}

export default Footer;
