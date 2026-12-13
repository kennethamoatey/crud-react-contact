import React,{useState} from 'react';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import {v4 as uuid} from 'uuid'

const Item = (props) => {

  const [modal,setModal]=useState(false);
  const [name,setName]=useState(props.user.name);
  const [location,setLocation]=useState(props.user.location);
  const [telephone,setTelephone]=useState(props.user.telephone)

  const handleModal=()=>{
    setModal(!modal)
  };
  const modalName=(event)=>{
    setName(event.target.value)
  };
  const modalLocation=(event)=>{
    setLocation(event.target.value)
  };
  const modalTelephone=(event)=>{
    setTelephone(event.target.value)
  };

  const handleEditor=(event)=>{
    event.preventDefault()
    let newData={
      name:name,
      location:location,
      telephone:telephone,
    };
    let editDetails={...props.user,...newData};
    props.editModal(props.user.id,editDetails);

    handleModal();
    console.log(handleModal())

    /*setName('');
    setLocation('');
    setTelephone('');
    */
  }
  

  return (
    <div>
      <div className='data' style={{marginBottom:'20px',textAlign:'center'}} >
          <h5>Name : {props.user.name}</h5>
          <h5>Telephone : {props.user.telephone}</h5>
          <h5>Location : {props.user.location}</h5>
          <Button variant="secondary" onClick={handleModal} style={{marginRight:'10px'}} >Edit</Button>
            <Button variant="danger" onClick={()=>{props.deletedUser(props.user.id)}}  >Delete</Button>
      </div>
      <div>
        <Modal show={modal} onHide={handleModal} >
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
          <Form.Group className="mb-3" controlId="formModalName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter Fullname" value={name} onChange={modalName} />
          
          </Form.Group>

              <Form.Group className="mb-3" controlId="formModalLocation">
                <Form.Label>Location</Form.Label>
                <Form.Control type="text" placeholder="Enter Location" value={location} onChange={modalLocation} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formModalTelephone">
                <Form.Label>Telephone Number</Form.Label>
                <Form.Control type="number" placeholder="Enter Telephone Number" value={telephone} onChange={modalTelephone} />
              </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModal} >
            Close
          </Button>
          <Button variant="primary" onClick={handleEditor} >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
      </div>
      
      </div>
  )
}

export default Item