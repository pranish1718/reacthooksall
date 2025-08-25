import React, { useState } from 'react'

function First() {
    let arr=['stone','paper','scissor']
       const[st,setSt]=useState()
    const[ifst,setIfst]=useState()
     const [cpuChoice, setCpuChoice] = useState('');
    
    function cpu(){
      const randomIndex = Math.floor(Math.random() * arr.length);
    const cpuMove = arr[randomIndex];
    setCpuChoice(cpuMove);
      if (cpuMove === st) {
      setIfst('Match tie');
    } else if (
      (cpuMove === 'paper' && st === 'stone') ||
      (cpuMove === 'scissor' && st === 'paper') ||
      (cpuMove === 'stone' && st === 'scissor')
    ) {
      setIfst('CPU wins');
    } else {
      setIfst('You win');
    }
        
      }
    

    
 
  
    
  return ( 
    <div >
      <button onClick={()=>setSt('stone')}>STONE</button>
     
<button style={{marginLeft:'10px'}} onClick={()=>setSt('paper')}>PAPER</button>
         
 <button style={{marginLeft:'10px'}}  onClick={()=>setSt('scissor')}>SCISSOR</button>
 <br></br>
    <button style={{marginLeft:'80px',marginTop:'20px'}} onClick={cpu}>Play</button><br></br>
            <div style={{marginLeft:'80px'}}> 
                <h3>{st}</h3>
               <h3>{cpuChoice}</h3>
               <h3> {ifst}</h3>
                </div>
           
    </div>
  )
}

export default First
