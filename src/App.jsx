import React from 'react'
import List from './Components/List'
import Input from './Components/Input'
import Container from './Components/Container'

const App = () => {
  return (
    <div style={{backgroundColor:'#413D38'}} className='h-[100vh] w-full text-white flex flex-col justify-center items-center gap-10'>
     <Input/>
     <Container/>
    </div>
  )
}

export default App
