
function EventArgument(){
    function handleClick(message){
        alert(message)
    }

    return(
        <div className="p-6">
            <button onClick={()=>handleClick("Login successful!")} className="m-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 cursor-pointer">Login</button>
            <button onClick={()=>handleClick("Log Out successful!")} className="m-6 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer">Log out</button>
            <button onClick={()=>handleClick("Registered successful!")} className="m-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer">Register</button>
        </div>
    )
}

export default EventArgument;