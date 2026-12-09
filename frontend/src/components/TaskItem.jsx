function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

function TaskItem({ task, index, onToggle, onEdit, onDelete }) {
  const due = task.dueDate ? new Date(task.dueDate) : null;
  const overdue = due && !task.completed && due < new Date(new Date().toDateString());

  return (
    <li className={`task-row ${task.completed ? "is-complete" : ""}`}>
      <span className="row-number">{String(index + 1).padStart(2, "0")}</span>
      <button
        className="completion-mark"
        type="button"
        onClick={() => onToggle(task._id)}
        aria-label={task.completed ? `Reopen ${task.title}` : `Complete ${task.title}`}
        aria-pressed={task.completed}
      >
        {task.completed ? "✓" : ""}
      </button>
      <div className="task-copy">
        <div className="task-name-line">
          <h3>{task.title}</h3>
          <span className={`priority-label priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <p className="task-dates">
          {due && <span className={overdue ? "overdue" : ""}>{overdue ? "OVERDUE" : "DUE"} {formatDate(task.dueDate)}</span>}
          {task.createdAt && <span>ADDED {formatDate(task.createdAt)}</span>}
        </p>
      </div>
      <div className="row-actions">
        <button type="button" onClick={() => onEdit(task)}>Edit</button>
        <button type="button" className="delete-link" onClick={() => onDelete(task._id)}>Remove</button>
      </div>
    </li>
  );
}

export default TaskItem;
