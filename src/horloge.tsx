import { useState } from "react";
import "./style.css";

export default function Horloge() {
    const [date, setDate] = useState(new Date());

    setTimeout(() => {
        setDate(new Date());
    }, 1000);
    
    return (
        <div className="section section-white">
        <h2>Horloge</h2>
        <p>{date.getHours()} : {date.getMinutes()} : {date.getSeconds()}</p>
    </div>
    )
}
