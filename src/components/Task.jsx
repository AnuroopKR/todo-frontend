import React from 'react'
import { useEffect } from 'react'

const Task = ({tasks,handleDelete}) => {
  return (
    <div className=''>
        {tasks.length>0&&tasks.map((item)=>(
            <div key={item._id} className='mb-2 bg-amber-100 p-2 flex justify-between'>
            <h1>{item.task}</h1>
            <button className='' onClick={()=>handleDelete(item._id)}>Delete</button>
        </div>
        ))}

    </div>
  )
}

export default Task