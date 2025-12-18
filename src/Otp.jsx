import { forwardRef, useState } from "react";

const Otp = (props) => {
      function handleFocus(e) {
        e.target.preventDe
    const len = e.target.value.length;
    e.target.setSelectionRange(len, len);
  }
  return (
    <input 
      ref={props.reference}
      type="text"               

      inputMode="numeric"
      maxLength={1}  
      value={props.val}     
      onFocus={handleFocus} 
      onMouseUp={handleFocus} 
      onKeyDown={(e)=>{props.onBack(e); handleFocus()}}   
      onChange={(e)=>{props.onChange(e)}} 
      className="rounded-3xl w-9 h-10 bg-blue-400 text-black m-1 px-3 font-medium
    [&::-webkit-inner-spin-button]:appearance-none
      [&::-webkit-outer-spin-button]:appearance-none"
    />
  );
};

export default Otp;
