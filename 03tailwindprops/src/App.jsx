// import { useState } from 'react'
import './index.css'

import './App.css'
import Card from './components/card'


function App() {
  // const [count, setCount] = useState(0)
  // let myObj ={
  //   username: "shikharsinha",
  //   age:19
  // };
  // let newArr=[1,2,3,4];
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl'>hello tailwind world</h1>
      
      <Card  username="think Innovative"  btnText="visitME" />  
      <Card  username="shikharsinha"  btnText="clickME"/>

    </>
  )
}

export default App
