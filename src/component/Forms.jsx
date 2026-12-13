import React,{useState} from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import {v4 as uuid} from 'uuid'

const Forms = (props) => {

  const [name,setName]=useState('');
  const [location,setLocation]=useState('');
  const [telephone,setTelephone]=useState('');

  const handleName =(event)=>{
    setName(event.target.value)
  }
  const handleLocation=(event)=>{
    setLocation(event.target.value)
  }
  const handleTelephone=(event)=>{
    setTelephone(event.target.value)
  }
 const handleSubmit=(event)=>{
event.preventDefault()
if(name.length>0 && location.length>0 && telephone.length>9){
  
let newUsers={
  name:name,
  location:location,
  telephone:telephone,
  id:uuid()
}
props.handleUsers(newUsers)
}

setName('')
setLocation('')
setTelephone('')
 }
  return (
    <div className='container' onSubmit={handleSubmit}>
        <Form>
          <Form.Group className="mb-3" controlId="formBasicName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter Fullname" value={name} onChange={handleName} />
          
          </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicLocation">
          <Form.Label>Location</Form.Label>
          <Form.Control type="text" placeholder="Enter Location" value={location} onChange={handleLocation} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicTelephone">
          <Form.Label>Telephone Number</Form.Label>
          <Form.Control type="number" placeholder="Enter Telephone Number" value={telephone} onChange={handleTelephone} />
        </Form.Group>
     
        <Button variant="primary" type="submit">
          Submit
        </Button>
    </Form>
    </div>
  )
}

export default Forms