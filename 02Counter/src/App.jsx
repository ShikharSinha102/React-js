import { useState } from 'react'

import './App.css'

function App() {
  // const [count, setCount] = useState(0)
   let [counter,setCount]=useState(15)

  // let counter = 15;
  const addValue=()=>{
    console.log("cliked",counter);
    counter =counter+1;  
    // counter =counter+1; //interview question 1 se multiple counter honge to kya hoga 
    // counter =counter+1;
    // counter =counter+1;
    setCount(counter)


    // setCount(prevCounter => prevCounter+1)       //ab value ek baar click krne pr 4 value badhengi   arrow function
    // setCount(prevCounter => prevCounter+1)
    // setCount(prevCounter => prevCounter+1)
    // setCount(prevCounter => prevCounter+1)

    
  };
  const removeValue= ()=>{
    console.log("clicked", counter);matchMedia.bcbn

    setCount(counter-1);
    
  }

  return (
    <>
      <h1>think REACT </h1>
<h2>Counter value : {counter}</h2>  




<button
onClick={addValue}>Add value</button>
<br />
<button onClick={removeValue}> remove value</button>




  </>
  )
}

export default App
