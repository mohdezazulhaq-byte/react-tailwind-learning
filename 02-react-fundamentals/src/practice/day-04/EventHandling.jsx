function EventHandling(){
    function handleClick(){
        alert("Button Clicked");
    }
    function login(){
        alert("You Login")
    }
    function logout(){
        alert("You Log Out")
    }
    function register(){
        alert("You are Now registered")
    }

    return(
        <div className="p-6">
            <button onClick={login} className="m-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 cursor-pointer">Login</button>
            <button onClick={logout} className="m-6 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer">Log out</button>
            <button onClick={register} className="m-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer">Register</button>
        </div>
    )
}

export default EventHandling;