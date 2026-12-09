import { useState } from "react";

function ArrayState() {

    const [skills, setSkills] = useState([
        "HTML",
        "CSS",
        "JavaScript"
    ]);
    function removeSkills(skillName){
        setSkills(prev => prev.filter(skill => skill !==skillName))
    }


    function addReact() {
        if(!skills.includes("React")){ setSkills([...skills, "React"]) }
    }

    function addTailwind() {

        if(!skills.includes("Tailwind")){
            setSkills([...skills, "Tailwind"]);
        }
    }
    function resetSkills() {
        setSkills(["HTML",
            "CSS",
            "JavaScript"]);
    }

    return (
        <div className="p-6 bg-[#1B1B1B] text-white">
            <h1 className="text-2xl font-bold text-center">My Skills</h1>
            <ul className=" flex flex-col items-start gap-2">
                {skills.map((skill) => {
                    return <li key={skill} className="flex justify-between bg-black w-full max-w-lg h-[50px] mx-auto p-2 text-xl font-bold rounded-lg">{skill}<button onClick={() => removeSkills(skill)} className="bg-red-600 rounded-lg px-2 hover:bg-red-700 ">remove</button></li>;
                })}
            </ul>
            <p className="text-center m-2">{skills.length>0 ? "Total Skills" : "There is no Skill " } {skills.length}</p>
            <div className="flex flex-col gap-3">
                <button onClick={addReact} className="bg-white text-black w-full max-w-lg mx-auto  rounded-lg h-[40px] ">Add React</button>
                <button onClick={addTailwind} className="bg-white text-black w-full max-w-lg mx-auto  rounded-lg h-[40px]">Add Tailwind</button>
                <button onClick={resetSkills} className="bg-[#323232] text-gray-200 w-full max-w-lg mx-auto  rounded-lg h-[40px]">Reset Skills</button>
            </div>

        </div>
    )
}

export default ArrayState;