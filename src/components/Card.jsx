import react from 'react';


function Card({
    title="default title",
    desc="default desc" ,
    id=0,
    handleDelete,
    handleEdit}){
    return(
        <div className='bg-neutral-300 border rounded-sm p-2 m-2 w-90 max-w-sm min-w-sm '>
           <h3 className='font-bold uppercase text-lg overflow-hidden text-ellipsis'>{id}{"."}{title}</h3>
           <p className='p-2 pb-4 text-pink-950 overflow-hidden text-ellipsis '>{desc}</p>
           <div className='flex justify-end '>
               <button className='bg-orange-300' onClick={()=>handleEdit(id-1)}>Edit</button>
               <button className='bg-red-400' onClick={()=>handleDelete(id-1)}>Delete</button>
           </div>
        </div>
    );
}

export default Card;