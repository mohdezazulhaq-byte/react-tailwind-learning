function PersonalCard() {
  const name = 'Mohd Ejaz';
  const prof = 'Frontend Developer';
  return (
    <div className=" flex justify-center bg-[#F1F5F9]">
      <div className="flex flex-col w-full max-w-sm bg-white p-6 m-6 rounded-xl gap-4">
        <h1 className="text-3xl text-blue-600 font-bold ">{name}</h1>
        <h2 className="text-xl font-semibold ">{prof}</h2>
        <p className="text-gray-500">I am a Computer Science graduate currently learning React JS and Tailwind CSS.</p>
        <h3 className="text-xl text-black mt-4">My Skills</h3>
        <ul className=" list-disc mx-4 flex flex-col gap-4">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS (Learning)</li>
          <li>Tailwind CSS (Learning)</li>
        </ul>
        <button className="bg-blue-600 text-white text-center px-4 py-2 mt-4 rounded-xl">Learn More</button>
      </div>

    </div>

  )
}

export default PersonalCard;