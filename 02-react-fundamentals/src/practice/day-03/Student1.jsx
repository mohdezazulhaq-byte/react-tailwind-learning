import StudentCard from "./StudentCard";
import ConditionalRendering from "./ConditionalRendering";

function Student1() {
    const students = [{ id: 101, name: 'Tanmay', course: 'Java', age:26, fees: 10000, isPaid:true }, { id: 102, name: 'Tina', course: 'C/C++', age:27, fees:15000, isPaid:true }, { id: 103, name: 'Taniya', course: 'English', age:26, fees:20000, isPaid:false }];
    const paidStudents = students.filter(
            student => student.isPaid === true
        );
    const pendingStudents = students.filter(
        student => student.isPaid === false
    )

    return (
        
        <div className="p-6">
            <h1 className="text-2xl font-bold ">Student List</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {students.map((student) => {
                    return (
                        <StudentCard
                            key={student.id}
                            name={student.name}
                            course={student.course}
                            age={student.age}
                            fees={student.fees}
                            isPaid={student.isPaid}
                        />
                    )
                })}
            </div>
            
        </div>
    )

}

export default Student1;