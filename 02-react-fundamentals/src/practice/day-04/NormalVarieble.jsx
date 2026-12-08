
function NormalVarieble(){
    let count = 0;
    function increaseCount(){
        count = count + 1;
        console.log(count);

    }
    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold">Count : {count}</h1>
            <button onClick={increaseCount} className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer">Increase</button>
        </div>
    )
}

export default NormalVarieble;