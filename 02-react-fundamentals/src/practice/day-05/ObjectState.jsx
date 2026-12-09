import { useState } from "react";

function ObjectState() {
    const [student, setStudent] = useState({
        name: "Mohd Ejaz",
        age: 27,
        course: "React JS",
        isPaid: false
    });
    function ageIncrease(){
        setStudent(prev =>({...prev, age: prev.age +1}));
    }
    function courseUpdate(){
        setStudent(prev =>({...prev, course: prev.course ="Full Stack" }));
    }
    function paymentUpdate(){
        setStudent(prev => ({...prev, isPaid: !prev.isPaid }));
    }
    function resetProfile(){
        setStudent({
            name: "Mohd Ejaz",
            age: 27,
            course: "React Js",
            isPaid: false
        })
    }
    return(
        <div className="flex flex-col justify-center items-center gap-4 bg-[#1B1B1B] text-white py-2 ">
            <h1 className="text-2xl font-bold">Student Profile</h1>
            <div className="w-full h-[1px] bg-gray-400"></div>
            <div className="">
                <h1>Name : {student.name} </h1>
                <h1>Age : {student.age} </h1>
                <button onClick={ageIncrease}>Increase Age</button>
                <h1>Course : {student.course} </h1>
                <button onClick={courseUpdate}>Course Update</button>
                <p> Payment : <span className={`text-xl font-bold rounded-lg px-2 py-1 ${!student.isPaid ? " bg-red-600" : " bg-green-500"}`}> {!student.isPaid ? "Pending": "Successfull"} </span></p>
                <button onClick={paymentUpdate}>Payment Update</button>
                <button onClick={resetProfile}>Reset Profile</button>
            </div>
        </div>
    )
}

export default ObjectState;