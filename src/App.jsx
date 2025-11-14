import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <>
    <Navbar></Navbar>
    <div className='parent'>
      <Card user='Shravan' img='https://plus.unsplash.com/premium_photo-1760440042178-8863252c9bba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8'/>
      <Card user="Joy" img='https://images.unsplash.com/photo-1762795116942-1faf2ae6cf84?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='parth' img='https://images.unsplash.com/photo-1762710940358-e3351cc9ff34?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='harshal' img='https://images.unsplash.com/photo-1761839256840-7780a45b85dc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3N3x8fGVufDB8fHx8fA%3D%3D'/>
    </div>
    </>
  )
}

export default App
