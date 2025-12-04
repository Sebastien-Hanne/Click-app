import { useState } from "react";
import "./style.css";

export default function ChronoStart(){

    const [IsRunning,setIsRunning] = useState(false);
    const [time,setTime] = useState(0);
    const [date,setDate] = useState(new Date(0));

    function start(){
        setTime(Date.now());
        setIsRunning(true);
    }

    setTimeout(() => {

        if(IsRunning){
            setDate(new Date(Date.now() - time))
        }
    },1000)

    return(
        <div className="section section-purple">
            <h2>Chronomètre</h2>
            <p>{date.getHours()} : {date.getMinutes()} : {date.getSeconds()}</p>
            <button className="click" onClick={start}>Start</button>
        </div>
    )
}

