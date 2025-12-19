import React from 'react'
import {
  House,
  MonitorPlay,
  ReceiptText,
  UsersRound,
  Settings,
  Menu,
  
} from "lucide-react";
function FixedSideBar() {
  return (
    <>
    <div className='bg-white w-12 sm:w-44 h-screen text-white-100 overflow-hidden transition-all duration-1000 pt-3 '>


       <div className='flex justify-around items-center mb-8'>
        <div className='sm:flex justify-around hidden'>Logo</div>
        <div className='sm:flex justify-around hidden'>Profile</div>
        <Menu className='sm:hidden block '></Menu>
       </div>
    
    <SideBarItems />
    </div>
    </>
  )
}
const items = [
    { label: "Home", icon: House },
      { label: "Webinar", icon: MonitorPlay },
      { label: "Billing", icon: ReceiptText },
      { label: "User Management", icon: UsersRound },
      { label: "Settings", icon: Settings },
]

function MenuItems({label,Icon}){
    return(<>
       <div className='flex sm:justify-between items-center justify-center p-2 hover:bg-gray-300 transition-all duration-300 ease-in-out cursor-pointer hover:text-black sm:hover:rounded-none rounded-full mx-0.5 my-1 '>
        <div className='hidden overflow-hidden sm:block transition-all duration-75 p-1 text-sm font-medium'>{label}</div>
        <Icon  ></Icon>
       </div>
    </>)
}

function SideBarItems(){
    return (<>
    {
        items.map((item)=>{
            return (
                <MenuItems key = {item.label} label ={item.label} Icon = {item.icon}/>
            )
        })
    }
    </>)
}

export default FixedSideBar

// the idea of this side bar will be - when sm:flex and logo will be swapped with menu logo 