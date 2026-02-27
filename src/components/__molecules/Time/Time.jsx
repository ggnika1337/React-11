import React, { useState } from "react";
import "./Time.css";
import Arrow from "../../../assets/Images/Arrow.svg";

function Time({
  Greeting,
  Planet,
  Location,
  Hours,
  Minutes,
  Timezone,
  handleClick,
  showText,
  arrowClass,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <div className="time-showbtn">
        <div className="time">
          <div className="greeting">
            <img className="planet-img" src={Planet} alt="" />
            <h1 className="greeting">{Greeting}</h1>
          </div>
          <h1 className="time-text">
            <span>{Hours}</span>:<span>{Minutes}</span>
            <span className="timezone">{Timezone}</span>
          </h1>
          <h1 className="location">IN {Location}</h1>
        </div>
        <div className="show">
          <h1 className="show-h1">{showText} </h1>
          <button onClick={handleClick} className="button">
            <img className={arrowClass} src={Arrow} alt="" />
          </button>
        </div>
      </div>
    </>
  );
}

export default Time;
