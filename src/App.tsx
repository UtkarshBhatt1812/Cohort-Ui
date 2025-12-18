import { APITester } from "./APITester";
import "./index.css";
import OtpPage from "./OtpPage";
import logo from "./logo.svg";
import reactLogo from "./react.svg";
import Button from "./Button" ;
import { useState } from "react";
import  LandingPage from './LandingPage'
export function App() {

  const [text,setText] =useState('')
  return (
   <>
  {/* <div className="flex flex-col gap-10 bg-blue-600 h-lvh w-lvw  justify-center items-center">
    <div className="text-green-400 text-md">
      Webinar <span className="absolute text-white">.gg</span>
    </div>

    <div className=" text-xl font-bold">
      Please confirm your age
    </div>

    <div>
      <input
        className="border-2 border-blue-400 rounded p-1 px-2 placeholder:text-gray-400 [&::-webkit-inner-spin-button]:appearance-none
    [&::-webkit-outer-spin-button]:appearance-none"
        type="number"
        placeholder="Your birth year" value={text}
        onChange={(e) => setText(e.target.value) } onClick={(e)=>{e.preventDefault}}
      />
    </div>

    <div>
      <Button disabled={ text === ''} />
    </div>
  </div> */}
  {/* <OtpPage></OtpPage> */}
  <LandingPage />
</>

  );
}

export default App;
