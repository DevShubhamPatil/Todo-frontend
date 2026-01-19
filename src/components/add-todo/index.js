import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './index.css';
import { Link, replace, useLocation, useNavigate } from "react-router-dom";


const AddTodo = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [targetDate, setTargetDate] = useState(new Date());
    const [hour, setHour] = useState(new Date().getHours() % 12 || 12);
    const [minute, setMinute] = useState(new Date().getMinutes());
    const [ampm, setAmpm] = useState(new Date().getHours() >= 12 ? 'PM' : 'AM');
    const [errors, setErrors] = useState({});
    const [isediting, setIsEditing] = useState(false);
    const textareaRef = useRef(null);

    const navigate = useNavigate();
    const location = useLocation();
    const todo = location.state?.todo;


    useEffect(() => {
        if (todo) {
            console.log('Editing todo:', todo);
            setIsEditing(true);
            setTitle(todo.title || '');
            setDescription(todo.description || '');
            setTargetDate(new Date(todo.target_date));
            setHour(new Date(todo.target_date).getHours() % 12 || 12);
            setMinute(new Date(todo.target_date).getMinutes());
            setAmpm(new Date(todo.target_date).getHours() >= 12 ? 'PM' : 'AM');
        }

    }, []);

    const validateTitle = (title) => {
        return title.trim().length > 0;
    };

    const validateDate = (date) => {
        const oneHourFromNow = new Date(Date.now() + 60 * 60 * 1000);
        return date > oneHourFromNow;
    };

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
        // Auto-resize textarea
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let formErrors = {};
        targetDate.setHours(ampm === 'PM' ? (hour % 12) + 12 : hour % 12, minute, 0, 0);
        targetDate.setMinutes(minute);
        if (!validateTitle(title)) {
            formErrors.title = 'Title is required.';
        }

        if (!isediting && !validateDate(targetDate)) {
            formErrors.targetDate = 'Please select a future date and time.';
        }

        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        setErrors({});
        console.log('Adding todo:', { title, description, target_date: targetDate.toLocaleString() });
        try {
            let response;
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            if (isediting) {
                response = await axios.patch('http://localhost:8080/todo', { 'id': todo.id, 'userID': userInfo.id, 'title': title, 'description': description, 'target_date': targetDate.toLocaleString() });
            } else {
                response = await axios.post('http://localhost:8080/todo', { 'userID': userInfo.id, 'title': title, 'description': description, 'target_date': targetDate.toLocaleString() });

            }
            // Handle successful add, e.g., redirect to todos
            console.log('Todo added', response.data);
            userInfo.todolist = response.data;
                localStorage.setItem('userInfo', JSON.stringify(userInfo));
            navigate('/todos');
        } catch (error) {
            console.error('Failed to add todo', error);
        }
    };

    const seterHour = (e) => {
        console.log(e.target.value);
        setHour(parseInt(e.target.value))
    }
    return (
        <div className="add-todo-container">
            <form className="add-todo-form" onSubmit={handleSubmit}>
                <h1 className="add-todo-heading">Add New Todo</h1>
                <div className="form-group">
                    <label className="form-label" htmlFor="title">Title:</label>
                    <input
                        type="text"
                        id="title"
                        className={`form-input ${errors.title ? 'error' : ''}`}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter todo title"
                        required
                    />
                    {errors.title && <div className="error">{errors.title}</div>}
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="description">Description:</label>
                    <textarea
                        ref={textareaRef}
                        id="description"
                        className={`form-textarea ${errors.description ? 'error' : ''}`}
                        value={description}
                        onChange={handleDescriptionChange}
                        placeholder="Enter todo description"
                        rows="1"
                    />
                    {errors.description && <div className="error">{errors.description}</div>}
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="targetDate">Due Date:</label>
                    <div className="date-time-container">
                        <div className="date-time">
                            <DatePicker
                                selected={targetDate}
                                onChange={setTargetDate}
                                dateFormat="Pp"
                                className={`form-input date-input ${errors.targetDate ? 'error' : ''}`}
                                id="targetDate"
                                showIcon={false}
                            />
                            <select
                                value={hour}
                                onChange={(e) => seterHour(e)}
                                className="time-select"
                            >
                                {Array.from({ length: 12 }, (_, i) => i + 1).map(h => (
                                    <option key={h} value={h}>{h}</option>
                                ))}
                            </select>
                            <span className="time-separator">:</span>
                            <select
                                value={minute}
                                onChange={(e) => setMinute(parseInt(e.target.value))}
                                className="time-select"
                            >
                                {Array.from({ length: 60 }, (_, i) => i).map(m => (
                                    <option key={m} value={m}>{m.toString().padStart(2, '0')}</option>
                                ))}
                            </select>
                            <select
                                value={ampm}
                                onChange={(e) => setAmpm(e.target.value)}
                                className="time-select"
                            >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                            </select>
                        </div>
                        <div>
                            {errors.targetDate && <div className="error">{errors.targetDate}</div>}
                        </div>
                    </div>

                </div>
                <div className="btns-container">
                    <button type="submit" className="add-todo-button add-button">{isediting ? 'Save Todo' : 'Add Todo'}</button>
                    {isediting && <button type="submit" className="add-todo-button delete-button">Delete Todo</button>}
                </div>
                <div className="links">
                    <Link to="/todos" className="link">Back to Todos</Link>
                </div>
            </form>
        </div>
    );
};

export default AddTodo;