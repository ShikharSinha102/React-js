import { useState } from 'react'

// import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  

  return (
    <>
{/* color variable pr curly braces nhi lagaye kyuki already curly braces lge huye hai*****************************  */}



    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">

      <div className="flex  flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">


      <button onClick={()=> setColor("green")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:'green'}}> GREEN</button>
      <button onClick={()=> setColor("red")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:'red'}}>RED</button>


<button onClick={()=> setColor("yellow")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:'yellow'}}>yellow</button>


<button onClick={()=> setColor("pink")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:'pink'}}>pink</button>


<button onClick={()=> setColor("black")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:'black'}}>Black</button>

<button onClick={()=> setColor("violet")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor: "violet"}}>violet</button>
      <button onClick={()=> setColor("white")} className='outline-none px-4 py-1 rounded-full text-black shadow-lg'
      style={{backgroundColor: "white"}}>white</button>
      <button onClick={()=> setColor("orange")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor: "orange"}}>orange</button>
      <button onClick={()=> setColor("silver")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor: "silver"}}>silver</button>
      <button  onClick={()=> setColor("brown")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor: "brown"}}>brown</button>

<button  onClick={()=> setColor("grey")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor: "grey"}}>grey</button>
      












      </div>



      </div>
      

      






    </div>





      
    </>
  )
}

export default App
