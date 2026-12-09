import { useState } from "react";

function ControlledInput(){
    const [name, setName] = useState("");
    function clearAll(){
        setName("");
    }

    return(
        <div className="p-6">
            
            <input
                type="text"
                value = {name}
                onChange={e => setName(e.target.value)}
            />

            <h1>Hello {name || "Guest"}</h1>
            <p>Characters in your Name are : {name.length}</p>
            <button onClick={clearAll}>Clear</button>

        </div>
    )
}

export default ControlledInput;