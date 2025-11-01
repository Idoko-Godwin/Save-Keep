import profilePic from "./assets/coverimage.jpg";
import { useState, useEffect } from "react";
const Header = () => {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const currentHour = new Date().getHours();

    let message = "";

    if (currentHour < 12 && currentHour >= 6) {
      message = "Good morning";
    } else if (currentHour >= 12 && currentHour < 17) {
      message = "Good afternoon";
    } else {
      message = "Good evening";
    }
    setGreeting(message);
  }, []);

  return (
    <>
      <div className="header">
        <h1 className="header-text">SAVEKEEP</h1>
      </div>

      <div className="container">
        <img src={profilePic} alt="" className="coverImage" />
        <div className="overlay"></div>
        <div className="welcome-message">
          <h1>{greeting} dear users. Welcome to SaveKeep</h1>
        </div>
      </div>

      <section className="aim-section">
        <h2 className="digital-photo">
          Digital Photo Gallery and Event Photos
        </h2>
        <p>The Best QR Code Photo Saving Platform for Life Memories</p>
        <p>Because it only happens once</p>
      </section>
    </>
  );
};

export default Header;
