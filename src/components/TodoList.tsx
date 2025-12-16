import TaskItem from "./TaskItem";

export default function TodoList() {
  return (
    <div
      style={{
        backgroundColor: "white",
        flex: 1,
        width: "100%",
        padding: "24px",
      }}
    >
      <span style={{ color: "#005000", fontSize: "24px", fontWeight: "bold" }}>
        Hello @Triet
      </span>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 8,
          height: "50px",
          margin: "16px 0",
        }}
      >
        <input
          type="text"
          placeholder="Add a new task"
          style={{
            padding: 8,
            borderRadius: 8,
            border: "1px solid black",
            width: "100%",
          }}
        />
        <button
          style={{
            minWidth: "120px",
            backgroundColor: "green",
            color: "white",
          }}
        >
          Add Task
        </button>
      </div>
      <div>
        {
          // for (let i = 0; i < 10; i++) {
          //     return (
          //         <TaskItem />
          //     )
          // }
          [
            "Nodejs",
            "React",
            "Next.js",
            "Tailwind",
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "SQL",
            "NoSQL",
          ].map((task) => (
            <TaskItem key={task} taskName={task} />
          ))
        }
      </div>
    </div>
  );
}
