import React, { useState, useEffect, useRef } from 'react';
import TodoCard from './TodoCard';
import Header from '../header';
import './index.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Todos = () => {
    // Sample data
    const navigate = useNavigate();
    const [todos, setTodos] = useState([]);
    const cardRefs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    } else {
                        entry.target.classList.remove('visible');
                    }
                });
            },
            { threshold: 0.2 }
        );

        cardRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, [todos]);
    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (userInfo) {
            setTodos(userInfo.todolist || []);
            return;
        }

        axios.get('http://localhost:8080/todo/all').then(response => {
            console.log('Fetched todos:', response);
            setTodos(response.data);
        }).catch(error => {
            console.error('Error fetching todos:', error);
        });
    }, []);

    const handleEdit = (todo) => {
        console.log('Edit todo with id:', todo);
        // TODO: Implement edit functionality
        navigate("/todoform", {
            state: { todo }
        });
    };

    const handleDelete = (id) => {
        console.log('Delete todo with id:', id);
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const handleAddTodo = () => {
        console.log('Add new todo');
        // TODO: Implement add functionality
    };

    return (
        <div className="page-background">
            <Header onAddTodo={handleAddTodo} />
            <div className="todos-container">
                <div className="todos-list">
                    {todos.map((todo, index) => (
                        <div
                            key={todo.id}
                            ref={(el) => (cardRefs.current[index] = el)}
                            className="todo-card-wrapper"
                        >
                            <TodoCard
                                todo={todo}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Todos;