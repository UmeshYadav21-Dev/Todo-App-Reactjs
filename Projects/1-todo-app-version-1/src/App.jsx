import AppName from "./componenets/AppName";
import AddTodo from "./componenets/AddTodo";
import Todoitem1 from "./componenets/TodoItem1";
import Todoitem2 from "./componenets/TodoItem2";
import "./App.css";

function App() {
  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <div className="items-container">
        <Todoitem1 />
        <Todoitem2 />
      </div>
    </center>
  );
}

export default App;
