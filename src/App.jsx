import React, { useState } from "react";
import Navbar from "./components/Navbar"

const App = () => {

  const show = true;
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const [checked, setChecked] = useState([]);



  const saveTodo = () => {
    setTodos([...todos, todo])
    setTodo("")
  }

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, deleteKrneWalaTodo) => deleteKrneWalaTodo !== index))
  }


  const editTodo = (index) => {
    setEditIndex(index);
    setEditValue(todos[index])
  }

  const renderEditMode = (index, newTodo) => {
    return (
      <>
        <input value={editValue} onChange={(e) => setEditValue(e.target.value)} className=" bg-amber-200 p-2 border-2 m-2 rounded-2xl w-1/3" />
        <button onClick={() => saveEditedTodo(index)} className="px-4 py-1 bg-blue-500 rounded-2xl">save</button>
      </>
    )
  }

  const saveEditedTodo = (index) => {
    const updateTodos = [...todos]
    updateTodos[index] = editValue
    setTodos(updateTodos)
    setEditIndex(null)
    setEditValue("")
  }

  const toggleCheck = (index)=>{
    const updateCheck = [...checked]
    updateCheck[index] = !updateCheck[index]
    setChecked(updateCheck)
  }

  return (
    <>
      <Navbar />      {/*ye navbar ho gya*/}

      <p className="font-bold flex justify-center p-2">myTodo - Managing all my todos at one place</p>

      <h1 className="font-bold p-4">Add Todo</h1>

      <div className="flex p-2 items-center">
        <input type="text" placeholder="enter ur todo" value={todo} onChange={(e) => setTodo(e.target.value)} className=" bg-amber-200 p-2 border-2 m-2 rounded-2xl w-1/3" />
        <button onClick={saveTodo} className="p-3 bg-blue-500 rounded-2xl font-bold">save</button>
      </div>

      <hr className="w-3/4 mx-auto my-4 border-2 border-black-400" />

      {show ?
        <div className="m-4 p-4 font-bold bg-amber-200 max-h-115 min-h-115 w-1/2 rounded-2xl overflow-y-auto">

          <ul>
            {todos.map((newTodo, index) =>
              <li key={index} className="flex justify-around m-2">
                {
                  editIndex === index ?
                    renderEditMode(index, newTodo)
                    :
                    <>
                      <input type="checkbox" checked={checked[index]} onChange={()=>toggleCheck(index)} className="w-5 h-5 mr-4 mt-5 flex items-center"/>
                      <span className={`p-2 border-2 m-2 rounded-2xl w-1/2 ${checked[index] ? "line-through":""}`}>{newTodo}</span>

                      <button onClick={() => editTodo(index)} className="px-4 py-1 bg-blue-500 rounded-2xl">Edit</button>
                      <button onClick={() => deleteTodo(index)} className="px-4 py-1 bg-blue-500 rounded-2xl">Delete</button>
                    </>
                }
              </li>
            )}
          </ul>
        </div>
        :
        <div className="m-4 p-10 font-bold bg-amber-200 h-120 w-1/2 rounded-2xl flex justify-center items-center">
          <h1>Add a Todo </h1>
        </div>
      }
    </>
  )
}
export default App