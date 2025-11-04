import React from 'react'
import { IoMdHome } from "react-icons/io";
import { IoIosNotifications, IoIosChatboxes, IoIosLogOut } from "react-icons/io";
import { FaShoppingBag, FaYoutube } from "react-icons/fa";
import { CiWallet } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";

const Sidebar = ({ bgColor, color }) => {
  return (
    <>
      <div
        className="side_bar_content"
        style={{
          backgroundColor: `${bgColor}`,
          color: `${color}`,
          borderRadius:"10px"
        }}
      >
        <div className="top_content">
          <div className="items"><IoMdHome className="icon" /> Home</div>
          <div className="items"><IoIosNotifications className="icon" /> Notification</div>
          <div className="items"><FaShoppingBag className="icon" /> Shop</div>
          <div className="items"><IoIosChatboxes className="icon" /> Conversation</div>
          <div className="items"><CiWallet className="icon" /> Wallet</div>
          <div className="items"><FaYoutube className="icon" /> Subscription</div>
          <div className="items"><CgProfile className="icon" /> My Profile</div>
        </div>

        <div className="bottom_content items">
          <IoIosLogOut className="icon" /> Log Out
        </div>
      </div>
    </>
  )
}

export default Sidebar
