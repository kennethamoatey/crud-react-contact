import React,{useState} from 'react';
import Forms from './component/Forms.jsx';
import List from './component/List.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {v4 as uuid} from 'uuid';



const App = () => {
  const [users,setUsers]=useState([{
    name:'Kenneth Amoatey',
    location:'Greater Accra',
    telephone:'0546275277',
    id:uuid()
    }])

    const handleUsers=(newUsers)=>{
      setUsers([...users,newUsers])
      console.log([...users,newUsers])
    };
    const modalEdit=(userId,editDetails)=>{
     let editorial=users.map((user)=>{
      if(user.id==userId){
        return editDetails
      };
      
     })
     setUsers(editorial);
     console.log(editorial)
    };

    const deleteUser=(userId)=>{
     let deletion= users.filter((user)=>{
        if(user.id!=userId){
          return user
        }
      })
      setUsers(deletion)
      console.log(deletion)
    }
    

  return (
    <Container className='container' style={{display:'grid',placeItems:'center',minHeight:'100vh',minWidth:'100vw',
      }}>
      <Row>
        <Col className='form' style={{border:'1px solid grey', borderRadius:'10px',height:'350px', width:'400px',
          backgroundColor:'rgba(236, 231, 231, 0.5)',boxShadow:'5px 5px 5px grey',padding:'10px', marginRight:'35px'
        }} >
        <Forms handleUsers={handleUsers} />
        </Col>

        <Col className='form' style={{border:'1px solid grey', borderRadius:'10px',height:'350px', width:'400px',
          backgroundColor:'rgba(236, 231, 231, 0.5)',boxShadow:'5px 5px 5px grey',padding:'10px', overflow:'scroll'
        }} >
        <List secondUsers={users} modalEditor={modalEdit} deleted={deleteUser} />
        </Col>
      </Row>
    </Container>
  )
}

export default App