import React, { useState } from 'react'

function GuessNUm() {
    const[number,setNumber]=useState()
    const[rdnumber,setRdNum]=useState(null)
    const[result,setResult]=useState()
    let arr=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]


    function handlechange(e){
        setNumber(e.target.value)
    }
    function match(){
        const num = parseInt(number);
        if (isNaN(num) || num < 1 || num > 20) {
      alert("Enter a number between 1–20");
      return;
    }else{
    let rdm=Math.floor(Math.random()*arr.length)
    let randomnumber=arr[rdm];
    setRdNum(randomnumber)
    if(randomnumber===num){
        setResult('Yes,matched number')
    }else{
        setResult('not matched')
    }
         
    }}
  return (
    <div>
        <p>Enter the number between 1-20</p>
      <input type='text' onChange={handlechange}></input>
      <button onClick={match}>Check</button>
      <p>Your input is:{Number}</p>
      {rdnumber}
      <p>{result}</p>
      
    </div>
  )
}

export default GuessNUm
