import React from "react";
import { FcSearch } from "react-icons/fc";
import { IoFilter } from "react-icons/io5";
import { BsToggle2Off } from "react-icons/bs";
import { BsToggle2On } from "react-icons/bs";

const Navbar = ({ bgColor, color, toggleButton, toggle }) => {

  const bgColorHangle = color == "balck" ? "#3cbc5c5" : "black";
  return (
    <>
      <div className="navbar_bar"
        style={{
        backgroundColor:`${bgColorHangle}`
      }}
      >
        <div
          className="logo"
          style={{
            backgroundColor: ` ${bgColor}`,
            color: `${color} `,
          }}
        >
          {" "}
          WDM
          <div onClick={toggleButton}>
            {toggle ? <BsToggle2On /> : <BsToggle2Off />}
          </div>
        </div>
        <div
          className="search"
          style={{
            backgroundColor: ` ${bgColor}`,
            color: `${color} `,
          }}
        >
          <div className="left">
            {" "}
            <FcSearch /> serch here ...
          </div>
          <div className="right">
            {" "}
            <IoFilter /> filter
          </div>
        </div>
        <div
          className="seller"
          style={{
            backgroundColor: ` ${bgColor}`,
            color: `${color} `,
          }}
        >
          {" "}
          Become a seller
        </div>
      </div>
    </>
  );
};

export default Navbar;
