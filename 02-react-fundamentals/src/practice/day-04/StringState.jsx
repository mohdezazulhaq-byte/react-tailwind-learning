import { useState } from "react";

function StringState(){
    const [name, setName] =useState("Mohd Ejaz");
    function changeName(){
        setName("Frontend Developer");
    }
    function reset(){
        setName("Mohd Ejaz");
    }
    return(
        <div className="flex flex-col p-6 justify-center items-center">
            <h2 className="text-gray-500 text-center text-xl">String State</h2>
            <h1 className="text-2xl">{name}</h1>
            <button onClick={changeName} className="p-2 bg-pink-600 text-white rounded-lg m-4 hover:bg-pink-700 cursor-pointer">Change Name</button>
            <button onClick={reset} className="p-2 bg-yellow-600 text-white rounded-lg m-4 hover:bg-yellow-700 cursor-pointer">Reset</button>
        </div>
    )
}

export default StringState;