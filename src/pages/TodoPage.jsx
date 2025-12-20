import React from 'react';
import { useState } from 'react';
import Card from '../components/Card.jsx';

function TodoPage(){

    const [inputValue,setInputValues]=useState("");
    const [items,setItems]=useState([]);

    function handleAdd(){
        if(inputValue.trim()!==""){
            setItems([...items,inputValue]);
            setInputValues("");
        }  
    }

    function handleDelete(idx){
       let temp=[];
       for(let i=0;i<items.length;i++){
        if(i!==idx){
          temp.push(items[i])
        }
       }
       setItems(temp);
    }

    return(
        <main className='font-mono w-screen min-h-screen flex flex-col justify-center items-center mt-10 min-h-screen '>
            <h1>TODO APP</h1>

          <section>
                <input type="text" placeholder="Enter your task" value={inputValue} onChange={(e)=>setInputValues(e.target.value)}/>
                <button style={{ backgroundColor: "rgb(129, 202, 129)" }} onClick={handleAdd}>
                      ADD
                    </button>
          </section>
          <section>
                {items.map((item, index) =>{
                   return <Card 
                   key={index} 
                   id={index+1}
                   title={item}
                   handledelete={handleDelete}
                   />
                })}
          </section>
        </main>

    )

}

export default TodoPage;
