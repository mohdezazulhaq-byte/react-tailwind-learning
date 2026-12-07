function Skill(){
    const skills = ['React', 'JavaScript', 'HTML', 'CSS'];
    return (
        <div className="p-6 ">
            <h1 className="text-2xl font-bold">My Skills</h1>
            <ul className="list-disc list-inside mt-4">
                {skills.map((skill)=>{
                    return <li key={skill}>{skill}</li>;
                })}
            </ul>
        </div>
    );

}

export default Skill;