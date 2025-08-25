import React, { useState } from 'react'
import Table from 'react-bootstrap/Table';

function TaskReact2() {
  const[student,setStudent]=useState([{
    name:'',
    mark:'',
    subject:''
  }])
  const[show,setShow]=useState('')

  function getInpt(e){
    // setStudent({...e,[e.target.name]:e.target.value})
    const { name, value } = e.target;
    setStudent((prev) => ({
      ...prev,          // keep old values
      [name]: value     // update only the changed field
    }));
  };
const[studentPerform,setStudentPerform]=useState([])
  function showObject(){
    setShow(student)
  }

  
  return (
    <div>
      <input type='text' placeholder='enter name' name='name' value={student.name} onChange={getInpt}>
      </input>
      <input type='text' placeholder='enter mark' name='mark' value={student.mark} onChange={getInpt}>
      </input>
      <input type='text' placeholder='subject' name='subject' value={student.subject} onChange={getInpt}>
       </input>
       <input type='text'></input>
       <button onClick={showObject}>Submit</button>
       {/* {show && (
       <p>name:{student.name}<br></br>
        mark:{student.mark}<br></br>
        subject:{student.subject}
       </p>
       )} */}
       {studentPerform.length>0 && (
        
      <Table striped bordered hover>
      <thead>
        <tr>
         
          <th>Name</th>
          <th>Marks</th>
          <th>subject</th>
        </tr>
      </thead>
      <tbody>
        
        <tr>
          <td>{student.name}</td>
          <td>{student.mark}</td>
          <td>{student.subject}</td>
        </tr>
        
         </tbody>
         </Table>
       )
}
    </div>
  )
}

export default TaskReact2
