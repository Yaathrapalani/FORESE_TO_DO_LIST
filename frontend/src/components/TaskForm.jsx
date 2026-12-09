import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: ""
};

function TaskForm({ task, saving, onSave, onCancel }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (!task) {
      setForm(initialForm);
      return;
    }

    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    });
  }, [task]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim()) return;

    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null
    });
  }

  return (
    <form className="task-editor" onSubmit={handleSubmit}>
      <div className="editor-heading">
        <h2>{task ? "Edit task" : "New task"}</h2>
        <button className="text-button" type="button" onClick={onCancel}>Close ×</button>
      </div>

      <div className="editor-fields">
        <label className="field-title">
          <span>Title</span>
          <input name="title" value={form.title} onChange={handleChange} maxLength="120" placeholder="Task title" required autoFocus />
        </label>
        <label className="field-description">
          <span>Description</span>
          <input name="description" value={form.description} onChange={handleChange} maxLength="500" placeholder="Optional" />
        </label>
        <label>
          <span>Priority</span>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          <span>Due date</span>
          <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </label>
      </div>

      <div className="editor-actions">
        <button className="text-button" type="button" onClick={onCancel}>Cancel</button>
        <button className="save-button" type="submit" disabled={saving || !form.title.trim()}>{saving ? "Saving…" : task ? "Save" : "Add task"}</button>
      </div>
    </form>
  );
}

export default TaskForm;
