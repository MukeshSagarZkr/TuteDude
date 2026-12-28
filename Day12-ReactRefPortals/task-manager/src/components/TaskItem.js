import TaskActions from './TaskActions';

function TaskItem({task, deleteTask, editTask}) {
    return(
        <div className="task-item">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <TaskActions 
                taskId={task.id}
                deleteTask = {deleteTask}
                editTask = {editTask}
            />
        </div>
    )
}

export default TaskItem;