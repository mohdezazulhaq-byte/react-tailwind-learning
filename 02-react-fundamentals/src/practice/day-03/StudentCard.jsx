import ConditionalRendering from "./ConditionalRendering";

function StudentCard({name, course, age, fees, isPaid}){
    
    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-2xl font-bold">Name: {name}</h2>
            <p className="text-gray-600">Course: {course}</p>
            <p>Age: {age}</p>
            <p>Fees: {fees}</p>
            <ConditionalRendering isPaid={isPaid} />
        </div>
    )

}

export default StudentCard;