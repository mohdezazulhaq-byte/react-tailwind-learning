import { useState } from "react";

function ShowHide(){

    const [showDetails, setShowDetails] = useState(false);
    function details(){
        setShowDetails(prev => !prev);

    }
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold">About Me</h1>
            <button onClick={details} className="p-2 bg-black text-white rounded-lg mt-4">{showDetails? "Hide Details" : "Show Details"}</button>
            <div className={!showDetails ? "hidden" :"block"}>
                <h2 className="text-2xl font-bold mt-4">Mohd Ejaz</h2>
                <h3 className="text-xl font-semibold mt-4">Frontend Developer</h3>
                <p>Learning React JS and Tailwind CSS.</p>
            </div>
        </div>
    )
}

export default ShowHide;