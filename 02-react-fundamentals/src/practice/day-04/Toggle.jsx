import { useState } from "react";

function Toggle(){
    const [isLoggedin, setLoggedin] = useState(false);
    function toggleLogin(){
        setLoggedin(prev => !prev);
    }
    return(
        <div className="p-6">
            <h1 className={`text-2xl font-bold ${isLoggedin ? "text-green-600" : "text-red-600"}`} >{isLoggedin? "Login" : "Log Out"}</h1>
            <button onClick={toggleLogin} className={`p-4 text-white rounded-lg ${isLoggedin? "bg-red-600" : "bg-green-600"}`}>{isLoggedin?"Log Out" : "Login"}</button>
        </div>
    )
}

export default Toggle;