import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskStats from "./components/TaskStats.jsx";
import { createTask, deleteTask, getTasks, toggleTask, updateTask } from "./services/taskService.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, remaining: 0, highPriority: 0 });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getTasks({
        search,
        status: filter === "all" ? "" : filter,
        page,
        limit: 20
      });

      if (page > result.pages && result.pages > 0) {
        setPage(result.pages);
        return;
      }

      setTasks(result.tasks);
      setStats(result.stats);
      setPages(result.pages);
      setTotal(result.total);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [filter, page, search]);

  useEffect(() => {
    const timeout = window.setTimeout(loadTasks, search ? 250 : 0);
    return () => window.clearTimeout(timeout);
  }, [loadTasks, search]);

  async function handleSave(formData) {
    setSaving(true);
    setError("");

    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
      } else {
        await createTask(formData);
        setPage(1);
      }

      setFormOpen(false);
      setEditingTask(null);
      if (!editingTask && page !== 1) {
        setPage(1);
      } else {
        await loadTasks();
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(id) {
    setError("");

    try {
      await toggleTask(id);
      await loadTasks();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Remove this task?")) return;
    setError("");

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function openNewTask() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditTask(task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  return (
    <div className="site-shell">
      <Header />
      <main className="page">
        <section className="page-heading">
          <h1>Tasks</h1>
          <button className="add-button" type="button" onClick={openNewTask}>＋ New task</button>
        </section>

        <TaskStats stats={stats} />

        {formOpen && (
          <TaskForm
            task={editingTask}
            saving={saving}
            onSave={handleSave}
            onCancel={() => { setFormOpen(false); setEditingTask(null); }}
          />
        )}

        <section className="tasks-section">
          <div className="section-topline">
            <h2>All tasks <span>{total.toString().padStart(2, "0")}</span></h2>
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                placeholder="Search tasks"
                aria-label="Search tasks"
              />
            </label>
          </div>

          <div className="list-controls">
            <div className="filter-list" role="group" aria-label="Filter tasks">
              {[{ value: "all", label: "All" }, { value: "active", label: "Active" }, { value: "completed", label: "Completed" }].map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={filter === item.value ? "filter-button selected" : "filter-button"}
                  onClick={() => { setFilter(item.value); setPage(1); }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="list-note">{total} {total === 1 ? "TASK" : "TASKS"}</span>
          </div>

          {error && <p className="feedback error" role="alert">{error}</p>}

          {loading ? (
            <p className="list-state">Loading…</p>
          ) : (
            <TaskList
              tasks={tasks}
              search={search}
              filter={filter}
              onToggle={handleToggle}
              onEdit={openEditTask}
              onDelete={handleDelete}
              onCreate={openNewTask}
            />
          )}

          {!loading && pages > 1 && (
            <nav className="pagination" aria-label="Task pages">
              <button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>← Previous</button>
              <span>{page} / {pages}</span>
              <button type="button" disabled={page === pages} onClick={() => setPage((current) => current + 1)}>Next →</button>
            </nav>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
