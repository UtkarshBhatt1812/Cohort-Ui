import React from "react";
import { CalendarPlus ,Plus,Video} from "lucide-react";
function Webinar() {
  return (
    <div className="bg-white grid grid-cols-2 h-50 text-[10px] gap-4 p-4 rounded-lg">
      
      <div className=" flex flex-col gap-2 text-black p-3 rounded justify-center items-center">
        <div className="bg-green-500 p-2 rounded-md">
            <CalendarPlus />
        </div>
        Schedule a Webinar
      </div>

      <div className=" flex flex-col gap-2 text-black p-3 rounded justify-center items-center">
           <div className="bg-green-500 p-2 rounded-md"><Plus />
        </div> 
        Join A Webinar
        
      </div>

      <div className=" flex flex-col gap-2 text-black p-3 rounded justify-center items-center">
        <div className="bg-green-500 p-2 rounded-md">
            <Video />
        </div>
        Open Recordings
      </div>

    </div>
  );
}

export default Webinar;
