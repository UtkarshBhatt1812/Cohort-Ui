import React, { useState } from "react";
import { Calendar } from "lucide-react";

function Calenders() {
  const [dateObj,setDateObj] = useState(new Date());

  const date = dateObj.getDate();
  const month = dateObj.toLocaleString("en-IN", { month: "long" });
const day = dateObj.toLocaleString("en-IN", { weekday: "long" });

  const year = dateObj.getFullYear();

  return (
    <div className="bg-white rounded-xl p-4 shadow-md w-full max-w-sm">
      
      {/* Date Header */}
      <div className="flex items-center gap-2 text-gray-600">
        <Calendar className="w-4 h-4" />
        <span className="text-sm">{`${day} ${date} ${month}, ${year}`}</span>
      </div>

      {/* Greeting */}
      <div className="mt-2 text-lg font-semibold text-black">
        Good Morning, Name
      </div>

      {/* Events */}
      <div className="mt-4">
        <Events />
      </div>

    </div>
  );
}

function Events() {
  return (
    <div className="flex gap-3 items-start bg-gray-100 rounded-lg p-3">
      
      {/* Time */}
      <span className="text-sm font-medium text-gray-500">09:30 AM</span>

      {/* Event Info */}
      <div>
        <div className="text-sm font-semibold text-black">
          Current Status
        </div>
        <div className="text-xs text-gray-500">
          Topic
        </div>
      </div>

    </div>
  );
}

export default Calenders;
