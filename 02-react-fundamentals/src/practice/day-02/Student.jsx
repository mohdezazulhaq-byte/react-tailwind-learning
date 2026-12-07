function Student(props){
    return(
        <div className="bg-white p-4 rounded-lg shadow-sm">
            <h2 className="text-xl font-bold">{props.name}</h2>
            <p>{props.course}</p>
        </div>
    );
}

export default Student;