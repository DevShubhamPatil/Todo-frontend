import React from 'react';

const TodoCard = ({ todo, onEdit, onDelete }) => {
    const formatDate = (isoString) => {
        const date = new Date(isoString);
        const options = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('en-GB', options).replace(',', ',');
    };

    return (
        <div className="todo-card">
            <div className="todo-main">
                <h3 className="todo-title">{todo.title}</h3>
                <p className="todo-description">{todo.description}</p>
            </div>
            <div className="todo-separator"></div>
            <div className="todo-footer">
                <p className="todo-date">Due: {formatDate(todo.target_date.toLocaleString())}</p>
                <div className="todo-actions">
                    <button className="edit-btn" onClick={() => onEdit(todo)}>Edit</button>
                    <button className="delete-btn" onClick={() => onDelete(todo.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default TodoCard;