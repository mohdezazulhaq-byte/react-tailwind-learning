
function Child({ onLogin, onLogout }) {
    return (
        <div>
            <button onClick={onLogin} className="m-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 cursor-pointer">Login</button>
            <button onClick={onLogout} className="m-6 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer">Log Out</button>
        </div>

    )
}

export default Child;