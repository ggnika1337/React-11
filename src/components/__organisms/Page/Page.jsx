import React, { useEffect, useState } from "react";
import "./Page.css";
import NightTime from "../../../assets/Images/NightTime.png";
import Quote from "../../__atoms/quote/Quote";
import Moon from "../../../assets/Images/Moon.svg";
import Sun from "../../../assets/Images/Sun.svg";
import Time from "../../__molecules/Time/Time";
import DayTime from "../../../assets/Images/DayTime.png";

function Page() {
  const [greeting, setGreeting] = useState();
  const [planet, setPlanet] = useState();
  const [timeImg, setTimeImg] = useState();
  const date = new Date();
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    if (hours < 12) {
      setPlanet(Moon);
      setTimeImg(NightTime);
      setGreeting("GOOD EVENING, IT’S CURRENTLY");
    } else if (hours >= 12) {
      setGreeting("GOOD MORNING, IT’S CURRENTLY");
      setPlanet(Sun);
      setTimeImg(DayTime);
    }
  });
  return (
    <>
      <div
        className="hero"
        style={{
          backgroundImage: `url(${timeImg})`,
        }}
      >
        <Quote />
        <Time
          Planet={planet}
          Greeting={greeting}
          Hours={hours}
          Minutes={minutes}
          Timezone={timezone}
          Location={timezone}
        />
      </div>
    </>
  );
}

export default Page;
