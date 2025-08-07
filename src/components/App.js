import React, { useState } from 'react';
import "../styles.css";
import ListItem from './ListItem';
import InputArea from './InputArea';
import { items } from './InputArea';

export default function App() {
 
  

let [items , setItem] = useState([]);
function handleClick(input){
      setItem((preValue)=>{
       return [...preValue , input] ;
      });
      
}

function handleChecked(id){
    setItem((preValue)=>{
      return preValue.filter((element , index)=>{
        return index !== id;
      })
    })
}
  return (
    <div className="App">
      <h1>To-Do List</h1>
      <InputArea onClick = {handleClick} />
      {/* <input type="text" name="item" value={input} onChange={handleChange} />
      <button onClick={handleClick}>ADD</button> */}
      <ul>
        {items.map((item, index)=>{  return <ListItem key = {index} id= {index} item ={item} handleChecked ={handleChecked}/> })}
      </ul>
      
    </div>
  );
}
