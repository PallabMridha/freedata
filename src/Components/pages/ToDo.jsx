import React, { useEffect, useState } from 'react'
import { getDatabase, push, ref, set, onValue, remove } from "firebase/database";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";

const ToDo = () => {

  const [task, settask] = useState("")
  const [taskerror, settaskerror] = useState("")
  const db = getDatabase();
  const [viewtask, setviewtask] = useState([])


  const handleltaskinput = (e) => {
    settask(e.target.value);

  }
  const handeltaskbtn = () => {

    if (!task) {
      settaskerror("Task Is Missing")
    }
    else {
      set(push(ref(db, 'todotask/')), {
        name: task,
      }



      ).then(() => {
        alert("success");
        settask("")
      })
        .catch(() => {
          alert("error");
        });
    }

  }
  // *****************+++++++++
  useEffect(() => {
    const todotaskRef = ref(db, 'todotask/');
    onValue(todotaskRef, (snapshot) => {


      let arr = []
      snapshot.forEach((item) => {
        arr.push({...item.val(), id: item.key})
      })
      setviewtask(arr);

    });
  }, [])
//******************** */
const handeldeletbtn = (id)=>{
  remove(ref(db, 'todotask/' + id))
  
}
  return (
    <>
      <div className="py-5">
        <div className="max-w-sm mx-auto">
          <div className="mb-5">

            <input
              onChange={handleltaskinput}
              type="text"
              value={task}
              className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg  block w-full p-2.5 "
              placeholder="Add Task"

            />
          </div>

          {taskerror &&
            <div className={`bg-red-600 px-5 py-2.5 text-white w-[150px] rounded-lg font-medium mb-2`}>Task Is Missing</div>
          }
          <button
            onClick={handeltaskbtn}
            type="submit"
            className="text-white bg-green-700 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
          >
            Submit
          </button>
          {/* =================== */}

        </div>



        <div className="max-w-[1170px] m-auto">
          <div className="overflow-x-auto mt-4">
            <Table striped>
              <TableHead>
                <TableHeadCell>Task Name</TableHeadCell>
                <TableHeadCell>Color</TableHeadCell>
                <TableHeadCell>Category</TableHeadCell>
           
          
              </TableHead>
              <TableBody className="divide-y">
                <TableRow className="bg-white dark:border-gray-700 ">

                  {/* ================== sir */}
                  {/* Task Input Form (Create) */}

                  <form className="flex gap-2 mb-6">
                    <input
                      type="text"
                      placeholder="Enter a new task"
                      className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </form>
                  {/* Task List (Read) */}
                  <ul className="space-y-4">
                    {/* Task Item (Repeat for each task) */}
                    {viewtask.map((item, i) => (
                      <li className="flex justify-between items-center border rounded px-4 py-2 bg-gray-50">
                        <span className="text-gray-800">{i+1 }. {item.name}</span>
                        <div className="space-x-2">
                          <button className="text-blue-500 hover:underline">Edit</button>
                          <button onClick={ () => handeldeletbtn(item.id)} className="text-red-500 hover:underline">Delete</button>
                        </div>
                      </li>
                    ))}
                    {/* Add more static task items here */}
                  </ul>
                  {/* ================== sir end*/}






                </TableRow>




              </TableBody>
            </Table>
          </div>
        </div>




      </div>
    </>
  )
}

export default ToDo




