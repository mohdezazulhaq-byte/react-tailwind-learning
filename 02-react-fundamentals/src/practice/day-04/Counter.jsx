import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function increaseCount() {
        setCount(prev => prev + 1);

    }
    function decreaseCount() {
        setCount(prev => prev - 1);
    }
    function reset() {
        setCount(0);
    }
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="p-6 flex flex-col justify-center items-center w-[400px] h-[400px] bg-black mt-6 mx-auto rounded-lg ">
                <h1 className={`text-2xl font-bold ${count > 0 ? "text-green-600" : count < 0 ? "text-red-600" : "text-gray-500"}`}>Count : {count}</h1>
                <p className={`text-xl font-semibold my-2 ${count > 0 ? "text-green-600" : count < 0 ? "text-red-600" : "text-gray-500"}`}>{count > 0 ? "Positive Number" : count < 0 ? "Negative Number" : "Zero"}</p>

                <div className="flex">
                    <button onClick={decreaseCount} className="mt-4 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer mx-2">Decrease</button>
                    <button onClick={reset} className="mt-4 bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700 cursor-pointer mx-2">Reset</button>
                    <button onClick={increaseCount} className="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 cursor-pointer mx-2">Increase</button>
                </div>

            </div>
        </div>

    )
}

export default Counter;