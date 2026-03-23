import Image from "next/image";
import CardComponent from "./_components/CardComponent";

export default async function Home() {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });

  const students = await res.json();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Student Directory</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {students?.data?.map((student) => (
            <CardComponent key={student.id} student={student} />
          ))}

          {students?.data?.map((student)=>(<CardComponent key={student.id} student={student} />))}
        </div>
      </div>
    </div>
  );
}
