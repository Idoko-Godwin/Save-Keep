import React from "react";

const Feature = () => {
  const howItWorks = () => {
    alert("Page not yet available. Please check later.");
  };
  return (
    <div>
      <div className="QR-code-background">
        <h1>
          We instantly create a private event QR code for you that saves all
          full resolution <br />
          photos to your live event photo Gallery.
        </h1>
        <h3>No App. No Fuss</h3>

        <p>USE IT FOR PHOTOS + VIDEOS + GUESTBOOK + SLIDESHOW</p>
        <button className="howItWorks-btn" onClick={howItWorks}>
          How it Works
        </button>
      </div>
    </div>
  );
};

export default Feature;
