import React, { useState } from 'react'
import main from '../../config/gemini'

const Home = () => {
    const [show , setShow] = useState("")

    console.log(main("Write me a paragraph about Cow"));
    
    const handlePrompt = (e) => {
        setShow(e.target.value)
    }
    
    const handleSubmit = (e) =>{
        e.preventDefault()
        // main("Hi google")
    }
    

  return (
    <>
    <div className="flex flex-col justify-center items-center h-screen">
        <h1 className='font-Nunito text-[30px] font-bold'>What can I help with?</h1>
        <div className="relative">
           <form action="">
             <input onChange={handlePrompt} type="text" placeholder='Ask anything' className='mt-[40px] w-225 h-18.5 border-2 rounded-2xl py-[10px] px-[20px]'/>
            <button onClick={handleSubmit} className="btn btn-neutral absolute right-[10px] top-[56px]">Submit</button>
           </form>
        </div>

    </div>
    </>
  )
}

export default Home
