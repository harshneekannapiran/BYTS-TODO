import React from 'react';
import { useState } from 'react';
import Card from '../components/Card.jsx';

function TodoPage(){
    const [items,setItems]=useState([]);
    const[title,setTitle]=useState("");
    const[desc,setDesc]=useState("");

    function handleAdd(){
        if(title.trim()!=="" && desc.trim()!==""){
          let obj={
            title:title,
            desc:desc
          };
            setItems([...items,obj]);
            setTitle("");
            setDesc("")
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

    function handleEdit(idx){
      const newTitle=prompt("Enter new title");
       const newDesc=prompt("Enter new desc");
      if(newTitle!==null && newTitle.trim()!=="" && newDesc!==null && newDesc.trim()!==""){
        let temp=[];
        for(let i=0;i<items.length;i++){
          if(i==idx){
           let newObj={
            title:newTitle,
            desc:newDesc
           };
           temp.push(newObj);
          }
          else{
            temp.push(items[i]);
          }
        }
        setItems(temp);
      }
      else{
        alert("Invalid input field");
      }
    }

    return(
        <main className='font-mono w-screen min-h-screen flex flex-col justify-center items-center mt-10 '>
            <h1>TODO APP</h1>

          <section style={{display:"flex"}} >
                <input type="text" placeholder="Enter your title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                 <textarea  rows={5} placeholder="Enter your desc" value={desc} onChange={(e)=>setDesc(e.target.value)}/>
                <button style={{ backgroundColor: "rgb(129, 202, 129)" ,margin:"10px"}} onClick={handleAdd}>
                      ADD
                    </button>
          </section>
          <section>
                {items.map((item, index) =>{
                   return <Card 
                   key={index} 
                   id={index+1}
                   title={item.title}
                   desc={item.desc}
                   handleDelete={handleDelete}
                   handleEdit={handleEdit}
                   />
                })}
          </section>
        </main>

    )

}

export default TodoPage;
