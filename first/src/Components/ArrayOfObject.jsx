// export default function ArrayOfObject() {
//   let data = [
//     { id: 101, name: "ikshit rajbhar0", dsg: "Trainer", city: "delhi" },
//     { id: 102, name: "rahul rajbhar0", dsg: "Trainer", city: "delhi" },
//     { id: 103, name: "Nikhil rajbhar0", dsg: "Trainer", city: "delhi" },
//     { id: 104, name: "rajesh rajbhar0", dsg: "Trainer", city: "delhi" },
//     { id: 105, name: "shyam rajbhar0", dsg: "Trainer", city: "delhi" },
//     { id: 106, name: "Ashvani rajbhar0", dsg: "Trainer", city: "delhi" },
//   ];
//   return (
//     <>
//       <h1>Array of Objects Exaple</h1>

import { useState } from "react";

//       <table border={1} cellPadding={10} cellSpacing={0}>
//         <thead>
//           <tr>
//             <th>Id</th>
//             <th>Name</th>
//             <th>Designation</th>
//             <th>City</th>
//           </tr>
//         </thead>

//         <tbody>
//           {data.map((item, index) => {
//             return (
//               <tr key={index}>
//                 <td>{item.id}</td>
//                 <td>{item.name}</td>
//                 <td>{item.dsg}</td>
//                 <td>{item.city}</td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </>
//   );
// }

const students = [
  { id: 1, name: "Rahul", age: 22, course: "MERN Stack", city: "Delhi" },
  { id: 2, name: "Aman", age: 23, course: "Java", city: "Lucknow" },
  { id: 3, name: "Priya", age: 21, course: "Python", city: "Mumbai" },
  { id: 4, name: "Neha", age: 24, course: "React", city: "Noida" },
  { id: 5, name: "Rohit", age: 22, course: "Node.js", city: "Jaipur" },
];

export default function ArrayOfObject() {
  const [studentList, setStudentList] = useState(students);

  const updatedStudent = (id) => {
    const filteredStudents = studentList.filter((student) => {
      return student.id !== id;
    });

    setStudentList(filteredStudents);
  };

  return (
    <>
      <h1>Student Details</h1>

      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>AGE</th>
            <th>COURSE</th>
            <th>CITY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {studentList.map((student) => {
            return (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>{student.city}</td>
                <td>
                  <button onClick={() => updatedStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
