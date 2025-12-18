import React from "react";
import SideBar from "./SideBar";
import Card from "./Card";
import Webinar from "./Webinar";
import Calenders from "./Calender";

function LandingPage() {
  return (
    <div className="grid grid-cols-4 h-screen w-screen bg-black">
      
      {/* Sidebar */}
      <div className="col-span-1">
        <SideBar />
      </div>

      {/* Main Content */}
      <main className="col-span-3 bg-white-100 p-8 flex gap-2 mt-40">
        <Card />
        <Calenders />
        <Webinar />
      </main>

    </div>
  );
}

export default LandingPage;
