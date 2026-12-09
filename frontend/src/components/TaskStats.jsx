function TaskStats({ stats }) {
  const items = [
    { label: "Total", value: stats.total, tone: "" },
    { label: "Remaining", value: stats.remaining, tone: "" },
    { label: "Completed", value: stats.completed, tone: "finished" },
    { label: "High priority", value: stats.highPriority, tone: "urgent" }
  ];

  return (
    <section className="stats-strip" aria-label="Task summary">
      {items.map((item) => (
        <div className={`stat ${item.tone}`} key={item.label}>
          <strong>{item.value.toString().padStart(2, "0")}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}

export default TaskStats;
