import React from "react";

const SideBar = () => {
  return (
    <>
      <div className="side-bar">
        <h2 style={{textAlign:"center",padding:"1rem"}}>SideBar</h2>
        <ul className="list-nav">
          <li>DashBoard</li>
          <li>Profile</li>
          <li>Settings</li>
          <li>Privacy & Policies</li>
          <li>Logout</li>
        </ul>
      </div>
    </>
  );
};

export default SideBar;
