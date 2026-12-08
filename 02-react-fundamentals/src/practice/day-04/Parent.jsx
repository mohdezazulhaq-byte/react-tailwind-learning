import Child from "./Child";
function Parent() {
    function login() {
        alert("Hi You Login");
    }
    function logout(){
        alert("Hi You Log Out")
    }

    return (
        <div>
            <Child onLogin={login} onLogout={logout} />
        </div>

    )
}

export default Parent;