import React, { use, useEffect, useState } from "react";
import "./Page.css";
import NightTime from "../../../assets/Images/NightTime.png";
import Quote from "../../__atoms/Quote/Quote.jsx";
import Moon from "../../../assets/Images/Moon.svg";
import Sun from "../../../assets/Images/Sun.svg";
import Time from "../../__molecules/Time/Time";
import DayTime from "../../../assets/Images/DayTime.png";
import Bar from "../../__molecules/Bar/Bar";

function Page() {
  const [greeting, setGreeting] = useState();
  const [planet, setPlanet] = useState();
  const [timeImg, setTimeImg] = useState();
  const [showText, setShowText] = useState("MORE");
  const [arrowClass, setArrowClass] = useState("unflipped");
  const [toggleBar, setToggleBar] = useState(0);
  const [barBackground, setBarBackground] = useState();
  const [dayOfYear, setDayOfYear] = useState();
  const date = new Date();
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dayNumber = date.getDay();

  const dateNow = date.getDate();
  const monthNow = date.getMonth();

  useEffect(() => {
    if (hours < 6 || hours > 19) {
      setPlanet(Moon);
      setTimeImg(NightTime);
      setGreeting("GOOD EVENING, IT’S CURRENTLY");
      setBarBackground("rgba(0, 0, 0, 0.75)");
    } else if (hours >= 7) {
      setGreeting("GOOD MORNING, IT’S CURRENTLY");
      setPlanet(Sun);
      setTimeImg(DayTime);
      setBarBackground("rgba(255, 255, 255, 0.5)");
    }
  }, []);

  console.log(monthNow + dateNow);

  function handleClick() {
    if (showText === "LESS") {
      setShowText("MORE");
    } else {
      setShowText("LESS");
    }

    if (arrowClass === "unflipped") {
      setArrowClass("flipped");
    } else {
      setArrowClass("unflipped");
    }

    if (toggleBar === 0) {
      setToggleBar(460);
    } else {
      setToggleBar(0);
    }
  }

  return (
    <>
      <div
        className="hero"
        style={{
          backgroundImage: `url(${timeImg})`,
        }}
      >
        <div className="all-wrap">
          <Quote />
          <Time
            Planet={planet}
            Greeting={greeting}
            Hours={hours}
            Minutes={minutes}
            Timezone={timezone}
            Location={timezone}
            handleClick={handleClick}
            showText={showText}
            arrowClass={arrowClass}
          />
        </div>
        <Bar
          ToggleBar={toggleBar}
          BarBackground={barBackground}
          Location={timezone}
          DayOfWeek={dayNumber}
          DayOfYear={"60"}
        />
      </div>
    </>
  );
}

export default Page;
