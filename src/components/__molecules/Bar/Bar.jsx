import React from "react";
import "./Bar.css";

function Bar({
  ToggleBar,
  BarBackground,
  Location,
  DayOfWeek,
  DayOfYear,
}) {
  return (
    <>
      <div
        style={{
          height: `${ToggleBar}px`,
          backgroundColor: BarBackground,
        }}
        className="more-container"
      >
        <div className="wrap-box">
          <div className="box">
            <span className="heading">CURRENT TIMEZONE</span>
            <h1 className="answer">{Location}</h1>
          </div>
          <div className="box">
            <span className="heading">Day of the week</span>
            <h1 className="answer">{DayOfWeek}</h1>
          </div>
        </div>
        <div className="wrap-box">
          <div className="box">
            <span className="heading">Day of the year</span>
            <h1 className="answer">{DayOfYear}</h1>
          </div>
          <div className="box">
            <span className="heading">Week number</span>
            <h1 className="answer">9</h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Bar;
