import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/login';
import Signup from './components/signup';
import Todos from './components/todos/Todos';
import AddTodo from './components/add-todo';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/todoform" element={<AddTodo />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
