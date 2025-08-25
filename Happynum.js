import React, { useState } from 'react'

function Happynum() {
    const[num,setNum]=useState()
    const[display,setDisplay]=useState()

    function store(e){
        setNum(e.target.value)
    }
    function checkHAppy(){
        let temp=num
       while(temp!==1){
        let sum=0

while(temp>0){
    let digit=temp%10
    sum+=digit*digit
    temp=Math.floor(temp/10)
} 
if(sum==1){
  setDisplay(`The number ${num} happy number`);
  break
}else if(sum>1 && sum<10){
  setDisplay(`The number ${num} not happy number`);
  break
}
else{
temp=sum
}  
 }
    }
  return (
    <div>
      <input type='text' onChange={store}></input>
      <button onClick={checkHAppy}>Check</button>
      <p>{display} </p>
    </div>
  )
}

export default Happynum
