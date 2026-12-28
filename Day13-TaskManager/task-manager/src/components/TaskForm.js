/*
 - a control from component that manages its own local state
 - integration with our context api to add tasks globally
 - form validations & user experience features
 - clean seperation of concers - the form only knows about form things
*/

import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

function TaskForm() {
    const {addTask} = useTaskContext();

    const [formData, setFormData] = useState({
        title:'',
        description: "",
        priority: 'medium'
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title.trim()) return;

        addTask(formData);

        setFormData({title: '', description:'', priority:'medium'});
    }

    const handleChange = (e) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handlePriorityChange = (priority) => {
        setFormData(prev => ({
            ...prev,
            priority
        }));
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <h2>Add new Task</h2>
            <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input type="text"
                    id="title" name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title..."
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter task description..."
                    rows="3"
                />
            </div>

            <div className="form-group">
                <label>Priority</label>
                <div className="priority-buttons">
                    <button
                        type="button"
                        className={formData.priority === 'low' ? 'active' : ''}
                        onClick={() => handlePriorityChange('low')}
                    >
                        Low
                    </button>
                    <button
                        type="button"
                        className={formData.priority === 'medium' ? 'active' : ''}
                        onClick={() => handlePriorityChange('medium')}
                    >
                        Medium
                    </button>
                    <button
                        type="button"
                        className={formData.priority === 'high' ? 'active high' : 'high'}
                        onClick={() => handlePriorityChange('high')}
                    >
                        HIGH
                    </button>
                </div>
            </div>

            <button type="submit" disabled={!formData.title.trim()}>ADD TASK</button>
        </form>
    )
}

export default TaskForm;