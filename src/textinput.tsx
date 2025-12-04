import { useState } from "react"; 

export default function TextInput() { 
  const [message, setMessage] = useState("tapez ici ...");

    function msg(event : any) {
        const newMsg = event.target.value;
        setMessage(newMsg);
    }

  return (
    <div className="section section-black">
        <h2>Text Input</h2>
        <input type="text" onChange={msg}/>
        <p>message = {message}</p>
    </div>

  )
}