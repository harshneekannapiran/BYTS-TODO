import React from 'react';
import { useState } from 'react';

function TodoPage(){

    const [inputValue,setInputValues]=useState("");
    const [items,setItems]=useState([]);

    function handleAdd(){
        if(inputValue.trim()!==""){
            setItems([...items,inputValue]);
            setInputValues("");
        }
        
    }

    return(
        <>
           <main>
            <h1>TODO APP</h1>

            <section>
                <input type="text" placeholder="Enter your task" value={inputValue} onChange={(e)=>setInputValues(e.target.value)}/>
                <button onClick={handleAdd}>ADD</button>
            </section>
          <section>
  <ol className="list-decimal list-inside text-center mx-auto">
    {items.map((item, index) => (
      <li
        key={index}
        className="text-lg text-gray-700 font-medium">
        {item}
      </li>
    ))}
  </ol>
</section>

           </main>
        </>
    )

}

export default TodoPage;
