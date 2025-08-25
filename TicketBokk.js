import { type } from '@testing-library/user-event/dist/type'
import React, { useReducer, useState } from 'react'

function getMovie(pdt,action){
  switch(action.type){
    case 'ADD':
        return {obj:[...pdt.obj,action.payload],totalprice:pdt.totalprice+action.payload.price}
     
      
  }
}


function TicketBokk() {
//onClick={()=>dispatch({type:'del',payload:index})}

let movieList=[
    {
        name:'leo',
        price:120
    },
     {
        name:'ghilli',
        price:100
    },
     {
        name:'sachin',
        price:150
    }
]
const[store,dispatch]=useReducer(getMovie,{obj:[],totalprice:0})
const[count,setCount]=useState(1)

  return (
    <div>
      <div style={{display:'flex'}} >
      {movieList&& movieList.map(li=>{
      return <div style={{border:'1px solid', height:'150px',width:'300px' }}>MOVIENAME:{li.name}<br></br>
      <div style={{marginTop:'20px'}}>PRICE:${li.price}</div>
      <button  style={{marginTop:'20px'}} onClick={()=>dispatch({type:'ADD',payload:li})}>BUY TICKET</button>
      </div>

     
      })}
      </div>
      <div style={{fontSize:'30px'}}> Total price:{store.totalprice}</div>
      <div style={{display:'flex'}}>
         { store && store.obj.map((i,index) => (
      <div style={{ width: '18rem', border:'1px solid', marginTop:'20px'}}>
      <h3>name:{i.name} <br></br>
        price:{i.price}  <br></br>
      <button >del</button></h3>
      <button style={{marginBottom:'10px'}}>Add Ticket</button>
      <h3>count:{count}</h3>

     
     </div>  ))} 
     
     <h2></h2> 
      </div>
    </div>
  )
}

export default TicketBokk
