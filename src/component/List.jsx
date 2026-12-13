import React from 'react';
import Item from './Item.jsx';

const List = (props) => {
  return (
    
      <div>
       <h4 style={{textAlign:'center',color:'red'}}>List</h4> 
       
        {props.secondUsers.map(
          (user)=>{
            return(
              
              <Item user={user} key={user.id} editModal={props.modalEditor} deletedUser={props.deleted} />
             
            )
          })}
        </div> 
      
  )
}

export default List