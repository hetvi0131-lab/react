import React, { useState } from 'react'

const App = () => {
 
 const [number, setnumber ]=useState(0);
 
 function IncreaseNum(){
// let newnumber = number+1;
  setnumber(number+1);
 }

 function DecreaseNum(){
// let newnumber = number+1;
if(number !==0)return setnumber (number-1);
 }


  return (
 <>
<section className="py-15">
   <h1 className="text-4xl text-center font-extrabold">UseState == data that can change (data ne change karvo)</h1>
 <p className="text-2xl py-3 font-bold text-center">Increase And Decrease Counter </p>
 <div className="w-52 h-52 border bg-[#555] text-6xl font-extrabold rounded-xl py-2 px-4 flex items-center justify-center text-[#222] mx-auto">
  
  {number}</div>
<div className="flex justify-center items-center gap-5">
   <button className="bg-[#555] px-4 py-1 text-center rounded-lg w-54 h-12 text-xl  " onClick={IncreaseNum} >Increase</button>
 <button className="bg-[#555] px-4 py-1 text-center rounded-lg w-54 h-12 text-xl "onClick={DecreaseNum}>decrese</button>
</div>
 
</section>
 </>
  )
}

export default App
