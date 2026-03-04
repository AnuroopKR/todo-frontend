import { useState } from 'react'
import './App.css'
import Task from './components/task'
import { useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState("")
  const [showForm,setShowForm]=useState(false)
  const [task,setTask]=useState("")
  const fetchTask=async ()=>{
      const res=await fetch("http://localhost:7000/api")
      const data=await res.json()
      setTasks(data)

  }

  const handleSubmit=()=>{
    const data={task:task}
    const res=fetch("http://localhost:7000/api",{
      method:"POST",
      headers: {
    'Content-Type': 'application/json; charset=UTF-8', // Inform the server the body is JSON
  },
      body:JSON.stringify(data)
    })
    setShowForm(false)
    fetchTask()
  }

        const handleDelete=(id)=>{
      const res=fetch(`http://localhost:7000/api/${id}`,{
        method:"DELETE",
        headers: {
      'Content-Type': 'application/json; charset=UTF-8', // Inform the server the body is JSON
    },
      })
      fetchTask()
    }

  useEffect(()=>{
    fetchTask()
  },[])

  return (
    <>
      
      <div className='w-2xl bg-blue-200 p-5 rounded-2xl'>
        <div className='text-amber-300 w-full flex justify-center  p-3'>
        <div className='text-3xl w-3/4 flex justify-center'> 
          Todo
        </div>
        <button
        className='px-3'
        onClick={()=>setShowForm(true)}>
          add
        </button>
        
      </div>
      {showForm&& 
        <div className='bg-blue-100 mb-2'>
          <h2 className='mx-2'>Add Task</h2>
          <input type="text"
          className='bg-white p-2 m-2'
           value={task} onChange={(e)=>setTask(e.target.value)} />
           <button
           onClick={handleSubmit}>
            submit
           </button>
        </div>}
      <Task tasks={tasks} handleDelete={handleDelete}/>
      </div>
    </>
  )
}

export default App
