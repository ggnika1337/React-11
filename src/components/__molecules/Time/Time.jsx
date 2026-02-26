import React from "react";
import "./Time.css";

function Time({ Greeting, Planet, Location, Hours, Minutes, Timezone }) {
  return (
    <>
      <div className="time">
        <div className="greeting">
          <img src={Planet} alt="" />
          <h1 className="greeting">{Greeting}</h1>
        </div>
        <h1 className="time-text">
          <span>{Hours}</span>:<span>{Minutes}</span>
          <span className="timezone">{Timezone}</span>
        </h1>
        <h1 className="location">IN {Location}</h1>
      </div>
    </>
  );
}

export default Time;
