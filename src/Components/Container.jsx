import React, { useContext } from 'react'
import List from './List'
import { MyStore } from '../ContextApi/Context'
const Container = () => {
  let {taskData}=useContext(MyStore)
  return (
    <div style={{backgroundColor:'#262422'}} className='h-140 w-250 rounded-xl'>
     {
      taskData?.map((val)=>{ 
        //yaha par return karana jaroori nhi to ui nhi dikhega
       return (
        <List val={val} key={val.id}/>
       ) 
      })
     }
    </div>
  )
}

export default Container
