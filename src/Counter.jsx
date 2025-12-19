import {useState}  from'react';
function Counter(){
    const [count,setCount]=useState(0);

    function handleClick(x){
        setCount(count+x);
    }
    return(
        <>
        <div className="text-center bg-amber-100 border-2 border-amber-900 m-50 p-10 rounded-md w-fit h-max-fit mx-auto shadow-2xl shadow-amber-600">
        <h1 className="text-amber-700 text-shadow-black text-xl">Count : {count}</h1>
        <button className="transition-all duration-4 active:shadow-sm shadow-md shadow-amber-600 rounded-lg border-3 p-2 m-2 border-amber-700 bg-amber-200 " onClick={()=>handleClick(1)}>Increment</button>
        <button className="transition-all duration-4 active:shadow-sm shadow-md shadow-amber-600 rounded-lg border-3 p-2 m-2 bg-amber-200 border-amber-700" onClick={()=>handleClick(-1)}>Decrement</button>
        </div>
        </>
    )
}

export default Counter;