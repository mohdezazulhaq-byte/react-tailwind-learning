import { useState } from "react";

function StateVariable(){
    const [count, setCount] = useState(0);

    function increaseCount(){
        
        setCount(prevCount => prevCount + 1);
        

    }
    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold">Count : {count}</h1>
            <button onClick={increaseCount} className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer">Increase</button>
        </div>
    )
}

export default StateVariable;