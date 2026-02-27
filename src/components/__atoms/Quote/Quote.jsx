import React from "react";
import Refresh from "../../../assets/Images/Refresh.svg";
import "./Quote.css";

function Quote() {
  return (
    <>
      <div className="container">
        <div className="text-refresh">
          <span className="long">
            “The science of operations, as derived from mathematics more
            especially, is a science of itself, and has its own abstract truth
            and value.”
          </span>
          <img className="refresh" src={Refresh} alt="" />
        </div>
        <h1 className="short">Ada Lovelace</h1>
      </div>
    </>
  );
}

export default Quote;
