
// import { useEffect, useState } from "react";
// import { api } from "../api";

// const Get = () => {
//   const [todos, setTodos] = useState([]);
//    const code = "0cjMuysa";

//   useEffect(() => {
//     const callApi = async () => {
//       const res = await api.get(`/${code}`);
//       setTodos(res.data.data);
//       console.log(res);
//     };
//     callApi();
//     //console.log("asas");
    
//   }, [code]);

//   return (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold text-gray-800">Your Tasks</h2>

//       {todos.length === 0 ? (
//         <div className="text-center py-16 bg-white rounded-xl shadow-md">
//           <i className="fas fa-clipboard-list text-5xl text-gray-300 mb-4"></i>
//           <p className="text-gray-500">
//             No tasks yet. Add a task to get started!
//           </p>
//         </div>
//       ) : (
//         <div className="space-y-4">

//           {todos.map((todo) => (
//             <div
//               key={todo._id}
//               className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex items-start justify-between border border-gray-100"
//             >
//               <div className="flex items-start space-x-4 flex-1">
//                 <button
//                   className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
//                     todo.completed
//                       ? "bg-green-500 border-green-500 text-white"
//                       : "border-gray-300"
//                   }`}
//                 >
//                   {todo.completed && <i className="fas fa-check text-xs"></i>}
//                 </button>

//                 <div className="flex-1">
//                   <h3
//                     className={`font-semibold text-lg ${
//                       todo.completed
//                         ? "line-through text-gray-500"
//                         : "text-gray-800"
//                     }`}
//                   >
//                     {todo.title}
//                   </h3>
//                   <p className="text-gray-500">{todo.description}</p>
//                 </div>
//               </div>

//               {/* <div className="flex space-x-2">
//                 <button className="text-indigo-600 hover:text-indigo-800 transition">
//                   <i className="fas fa-edit"></i>
//                 </button>
//                 <button className="text-red-600 hover:text-red-800 transition">
//                   <i className="fas fa-trash"></i>
//                 </button>
//               </div> */}

//             </div>
//           ))}

//         </div>
//       )}
//     </div>
//   );
// };

// export default Get;
