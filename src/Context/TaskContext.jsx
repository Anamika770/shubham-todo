import React, { createContext, useState } from 'react'

export  const TaskContext = createContext()

const TaskProvider = ({children}) => {
     const [list,setList] = useState([])
  return (
    <TaskContext.Provider value={{ list, setList }}>
      {children}
    </TaskContext.Provider>
  )
}

export default TaskProvider