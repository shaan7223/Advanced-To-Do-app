import React, { useEffect, useState } from "react";
import { MdOutlineDone } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa";
import axios from "axios";

function App() {
  const [newtodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null)
  const [editedText, setEditedText] = useState("");

  //Handling the input
  const handleInput = (e) => {
    setNewTodo(e.target.value);
  };

  //Handling submit operation
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/todo", { text: newtodo });
      console.log("Todo added:", response.data);
      setTodos([...todos, response.data]);
      setNewTodo("");
    } catch (error) {
      console.log("Error occurred while adding todo:", error.message)
    }
  };

  //Displaying all Todos
  const displayTodos = async () => {
    try {
      const response = await axios.get("/api/todo")
      const existingTodos = response.data
      setTodos(existingTodos)
      console.log(existingTodos)

    } catch (error) {
      console.log("error fetchinging todos", error.message)
    }
  }

  useEffect(() => {
    displayTodos()
  }, [])

  //Updating the Todo
  const startEditing = (todo) => {
    setEditingTodo(todo._id)
    setEditedText(todo.text)
  }

  const saveEdit = async (id) => {
    try {
      const response = await axios.patch(`/api/todo/${id}`, { text: editedText })
      setTodos(todos.map((todo) =>
        (todo._id === id ? response.data : todo)
      ))
      setEditingTodo(null)
    }
    catch (error) {
      console.log("error updating todo", error.message)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todo/${id}`)
      setTodos(todos.filter((todo) => todo._id !== id))
    } catch (error) {
      console.log("error deleting Todo", error.message)
    }
  }

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id)
      const response = await axios.patch(`/api/todo/${id}`, { completed: !todo.completed })
      setTodos(todos.map((t) => t._id === id ?
        response.data : t))
    } catch (error) {
      console.log("error toggling todo", error.message)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-600 to-gray-900 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-2xl w-full max-w-lg p-8">
          <h1 className="text-5xl py-2 font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-purple-600 
          bg-clip-text text-transparent stroke-gray-600" >
            Task Manager
          </h1>

          <form onSubmit={handleSubmit} className="flex justify-center items-center  mb-10">
            <input
              type="text"
              value={newtodo}
              onChange={handleInput}
              placeholder="Enter your task here"
              className="border border-black rounded-lg drop-shadow-sm mx-1 p-2 w-4/5 placeholder-blue-300"
              
            />
            <button
              type="submit"
              className="text-white drop-shadow-sm bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg w-20 p-2 hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              Add
            </button>
          </form>

          {/* Displaying the list of todos */}
          <div>
            {todos.length === 0 ? (
              <div>

              </div>) :
              (<div>
                {todos.map((todo) => (
                  <div key={todo._id}>
                    {editingTodo === todo._id ? (
                      <div className="flex items-center gap-x-2">
                        <button
                          onClick={() => toggleTodo(todo._id)}
                          className={` border-gray-800 rounded-full ring-1 ring-gray-400 p-1 ${todo.completed ? "bg-green-600 border-green-700"
                            : "border-gray-400 hover:border-blue-600"}`}><MdOutlineDone className={`text-sm ${todo.completed ? "text-white" : "text-gray-400"}`} />
                        </button>
                        <input className="flex-1 p-2 m-2 border border-gray-700 outline-none focus:ring-2 focus:ring-blue-300 text-gray-700 rounded-lg  "
                          value={editedText} onChange={(e) => { setEditedText(e.target.value) }} />
                        <div className="flex gap-x-2">
                          <button className="text-green-700 px-1 mx-1 hover:text-green-500 font-" onClick={() => saveEdit(todo._id)}><MdOutlineDone /></button>
                          <button className="text-red-700 px-1 mx-1 hover:text-red-500" onClick={() => { setEditingTodo(null); setEditedText("") }}><IoClose /></button>
                        </div>
                      </div>
                    ) :
                      (<div className="flex items-center justify-between my-3 border-gray-100 border-b-2">
                        <div className="flex gap-2 items-center">
                          <button
                            onClick={() => toggleTodo(todo._id)}
                            className={` border-gray-800 rounded-full ring-1 ring-gray-400 p-1 ${todo.completed ? "bg-green-600 border-green-700"
                              : "border-gray-400 hover:border-blue-600"}`}><MdOutlineDone className={`text-sm ${todo.completed ? "text-white" : "text-gray-400"}`} />
                          </button>
                          <span className="font-semibold">{todo.text}</span>

                        </div>

                        <div className="flex gap-1">
                          <button className="text-blue-700 px-2 mx-1 hover:text-blue-500" onClick={() => startEditing(todo)}><MdModeEditOutline /></button>
                          <button className="text-red-700 px-2 mx-1 hover:text-red-500" onClick={() => deleteTodo(todo._id)}><FaTrash /></button>
                        </div>
                      </div>
                      )}
                  </div>
                ))}
              </div>)}
          </div>
        </div>
      </div>
    </>
  )
}
export default App;
