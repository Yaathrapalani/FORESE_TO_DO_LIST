import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, search, filter, onToggle, onEdit, onDelete, onCreate }) {
  if (tasks.length === 0) {
    const message = search
      ? "No tasks found."
      : filter === "completed"
        ? "No completed tasks."
        : "No tasks yet.";

    return (
      <div className="empty-list">
        <p>{message}</p>
        {!search && filter !== "completed" && <button className="inline-link" type="button" onClick={onCreate}>Add a task</button>}
      </div>
    );
  }

  return (
    <ol className="task-list">
      {tasks.map((task, index) => (
        <TaskItem
          key={task._id}
          task={task}
          index={index}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ol>
  );
}

export default TaskList;
