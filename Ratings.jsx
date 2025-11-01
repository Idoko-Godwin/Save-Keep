import React from "react";

const Ratings = () => {
  const ratingArray = [
    {
      rating: "150k+",
      comments: "Global Events",
      value: "Trusted by amazing hosts like you in Africa",
    },
    {
      rating: "Millions",
      comments: "of Happy Guests",
      value:
        "Helping you capture the life moments and legacy you want to leave behind!",
    },
    {
      rating: "#1",
      comments: "African Leading",
      value:
        "The site for saving photos and videos. built to help host like you turn moments into lifelog memories.",
    },
  ];

  const arraysRating = ratingArray.map((ratingArrays) => {
    return (
      <div className="array-container">
        <h1>{ratingArrays.rating}</h1>

        <h4>{ratingArrays.comments}</h4>

        <p>{ratingArrays.value}</p>
      </div>
    );
  });
  return <div className="rating-container">{arraysRating}</div>;
};

export default Ratings;
