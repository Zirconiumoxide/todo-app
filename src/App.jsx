import { useState, useRef, useEffect } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./index.css";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";



function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);
  const [loaded, setLoaded] = useState(false);

  const inputRef = useRef(null)



  
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, loaded]);
  
  
  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    
    if (todoString) {
      setTodos(JSON.parse(todoString));
    }
    
    setLoaded(true);
  }, []);
  
  
  const toggoleShowFinished = ()=>{
    setShowFinished(!showFinished)
  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
  };
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
  };
  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter(i=>i.id===id);
    setTodo(t[0].todo)
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    inputRef.current.focus()
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  };

  const handleEnter = (e) => {
    if (e.key == "Enter" && todo.length>3) {
      handleAdd();
    }
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-[35%]">
        <h1 className="font-bold text-center text-2xl">iTask - Manage your task at one place</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className="text-lg font-bold ">Add a todo</h2>
          <div className="flex">
          <input
            ref={inputRef}
            type="text"
            className="bg-white w-full px-3 py-2 rounded-full"
            onChange={handleChange}
            onKeyDown={handleEnter}
            value={todo}
          />
          <button
            className="bg-violet-800 hover:bg-violet-900 p-3 py-1 text-white rounded-lg mx-2 text-sm font-bold disabled:bg-violet-400 disabled:hover:bg-violet-500 active:bg-violet-700"
            onClick={handleAdd}
            disabled={todo.length<=3}
          >
            Save
          </button>
          </div>
        </div>
        <input type="checkbox" checked={showFinished} onChange={toggoleShowFinished}/>Show Finished
        <h2 className="text-lg font-bold">Your todos</h2>
        <div className="todos">
          {todos.length === 0 && <div>No todos to display</div>}
          {todos.map((item) => {
            return (showFinished || !item.isCompleted)&&(
              <div
                key={item.id}
                className="todo flex w-full justify-between my-1"
              >
                <div className="flex gap-5">
                  <input
                    name={item.id}
                    onChange={handleCheckbox}
                    type="checkbox"
                    checked={item.isCompleted}
                  />
                  <div className={!item.isCompleted ? "" : "line-through"}>
                    {item.todo}
                  </div>
                </div>
                <div className="buttons flex h-full">
                  <button
                    className="bg-violet-800 hover:bg-violet-900 p-4 py-1 text-white rounded-md mx-1 text-sm font-bold"
                    onClick={(e)=>{handleEdit(e, item.id)}}
                  >
                  <FaEdit />
                  </button>
                  <button
                    className="bg-violet-800 hover:bg-violet-900 p-4 py-1 text-white rounded-md mx-1 text-sm font-bold"
                    onClick={(e) => {
                      handleDelete(e, item.id);
                    }}
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
