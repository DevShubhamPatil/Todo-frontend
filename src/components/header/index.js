import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';

const Header = ({ onAddTodo }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">Todo App</h1>
        <Link to="/todoform" className="add-todo-btn">+ Add Todo</Link>
      </div>
    </header>
  );
};

export default Header;