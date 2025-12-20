import react from 'react';


function Card({title="default title",desc="default desc" ,id=0,handledelete}){
    return(
        <div className='bg-neutral-300  rounded-sm p-2 m-2 w-90 max-w-sm min-w-sm '>
           <h3 className='font-bold uppercase text-lg'>{id}{"."}{title}</h3>
           <p className='p-2 pb-4 text-pink-950'>{desc}</p>
           <div className='flex justify-end '>
               <button className='bg-orange-300'>Edit</button>
               <button className='bg-red-400' onClick={()=>{handledelete(idx)}}>Delete</button>
           </div>
        </div>
    );
}

export default Card;