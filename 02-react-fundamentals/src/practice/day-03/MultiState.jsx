import { useState } from "react";

function MultiState(){

    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    function increase(){
        setCount(prev => prev + 1);
    }
    function details(){
        setIsVisible(prev => !prev);
    }

    return(
        <div>
            <h1 className="text-2xl font-bold">Count : {count}</h1>
            <button onClick={increase} className="bg-blue-600 text-white p-4 m-4 rounded-lg">Increase</button>
            <button onClick={details} className="bg-gray-500 text-white p-4 m-4 rounded-lg">{isVisible?"Hide Details" : "Show Details"}</button>
            <div className={!isVisible ? "hidden" : "block"}>
                <h2 className="text-green-600 text-2xl font-bold">Welcome to React JS!</h2>
            </div>
        </div>
    )

}

export default MultiState;