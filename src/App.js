import React,{ useState} from 'react';
import './App.css'
import TodoApp from "./components/Todo.jsx";
import Signup  from "./components/signup.jsx";
import TodoItem from './components/TodoItem.jsx';

function App() {
const [currentPage, setCurrentPage] = useState("signup");

const handleSignupSuccess = () => {
    alert("Signup Successfully!");
    setCurrentPage("todo");
  };

  return (
    <div>
      {currentPage === "todo" && <TodoApp />}
      {currentPage === "signup" && <Signup onSignupSuccess={handleSignupSuccess} />
}
    </div>
  );
}

export default App;