import React, { useEffect,useRef, useState } from "react";
import Otp from "./Otp";

function OtpPage(slots ) {

slots =5;
const arr = Array(slots).fill(0)
const inputRef  = useRef([])
const [value,setVal] =useState(Array(slots).fill(""))
function handleOnChange(e,index){
  const val  = e.target.value ;  
    if(/^[0-9]?$/.test(val))
    {
      if(index!=slots-1 && val!='')
      {
        inputRef.current[(index+1)%slots].focus()
      }
      setVal(prev=>{
        const next = [...prev]
        next[index] = val ; 
        return next ; 
      });
    }
    else return;
  }
function handleOnBack(e,index){
  if(e.key !='Backspace')
  return 
  if(e.target.value=='' && index !=0)
  {
    inputRef.current[index-1].focus()
  }
  else {
    setVal((prev)=>{
      const next = [...prev]
      next[index]=''
      return next ; 
    })
  }

}
  return (
    <div className="bg-blue-600 w-lvw h-lvh flex items-center justify-center">
      <div className="flex gap-2">
        {
          arr.map((_,index)=>{
            return <Otp key={index} reference = {(e)=>{inputRef.current[index] = e}} onChange = {(e)=>{handleOnChange(e,index)}} value = {value[index]} onBack = {(e)=>handleOnBack(e,index)}></Otp>
          })
        }
      </div>
    </div>
  );
}

export default OtpPage;
