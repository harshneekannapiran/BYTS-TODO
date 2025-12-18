import React from 'react';
import { useState } from 'react';

function TodoPage() {
    const [inputValue, setInputValue] =useState("");

    function handleInput(event){
        const value=event.target.value;
        setInputValue(value);
        console.log(value);
    }

  return (
    <>
    <main>
        <h1> To Do App</h1>
        <section>
            <input value={inputValue} onChange={handleInput} type="text" name="add" />
            <button>ADD</button>
        </section>
        <p>{inputValue}</p>
        <section>
            <ol>
                <li>Item 1</li>
            </ol>
        </section>
    </main>
    </>
  )
}

export default TodoPage;