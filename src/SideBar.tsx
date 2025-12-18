import React from "react";
import {
  House,
  MonitorPlay,
  ReceiptText,
  UsersRound,
  Settings,
  Menu,
  
} from "lucide-react";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import Webinar from "./Webinar";
/* =======================
   Types
======================= */

interface MenuItemType {
  label: string;
  icon: LucideIcon;
}

/* =======================
   Menu Configuration
======================= */

const menuItems: MenuItemType[] = [
  { label: "Home", icon: House },
  { label: "Webinar", icon: MonitorPlay },
  { label: "Billing", icon: ReceiptText },
  { label: "User Management", icon: UsersRound },
  { label: "Settings", icon: Settings },
];

/* =======================
   Reusable Menu Item
======================= */

interface MenuItemProps {
  label: string;
  Icon: LucideIcon;
}

const MenuItem: React.FC<MenuItemProps> = ({ label, Icon }) => {
  return (
    <div
      className="group flex items-center justify-between px-3 py-2 mx-2 rounded-xl
      cursor-pointer text-gray-600 transition hover:bg-white hover:text-black"
    >
      <span className="text-sm font-medium">{label}</span>
      <Icon className="w-5 h-5 transition group-hover:text-black" />
    </div>
  );
};


const SideBar: React.FC = () => {
    const [visible, setvisible] = useState(true)
  return (<>
    { <aside className="hidden sm:flex md:w-64 h-screen bg-gray-100  flex-col">x
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        
        <div className="text-lg font-bold roundec bg-blue-400 rounded-3xl p-2">
            <div onClick={(prev)=>{setvisible(!prev)}}className="text-green-400 text-xs  ">
      Webinar <span className=" text-white text-xs ">.gg</span>
    </div></div>
        <div className="text-sm text-black">Profile</div>
      </div>

      {/* Menu */}
      <nav className="flex flex-col mt-4 gap-1">
        {menuItems.map((item) => (
          <MenuItem
            key={item.label}
            label={item.label}
            Icon={item.icon}
          />
        ))}
      </nav>
    </aside>}
    {
         <div className=" flex sm:hidden flex-col w-12 bg-white-100 justify-items-center items-center h-screen gap-3 p-2 transition-all duration-1000"onClick={()=>setvisible(prev=>!prev)}>
          
  <Menu />
  <House />
  <MonitorPlay />
  <ReceiptText />
  <UsersRound />
  <Settings/>
          
          
        </div>
    }
    </>
  );
};

export default SideBar;
