export default function TaskItem({ taskName }: { taskName: string }) {
  return (
    <div
      style={{
        backgroundColor: "lightgray",
        padding: 8,
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
      }}
    >
      <input type="checkbox" />
      <div style={{ marginLeft: 8, color: "black" }}>{taskName}</div>
      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          flexDirection: "row",
          gap: 8,
        }}
      >
        <button
          style={{
            backgroundColor: "blue",
            color: "white",
            padding: 8,
            borderRadius: 8,
          }}
        >
          Complete
        </button>
        <button
          style={{
            backgroundColor: "green",
            color: "white",
            padding: 8,
            borderRadius: 8,
          }}
        >
          Edit
        </button>
        <button
          style={{
            backgroundColor: "red",
            color: "white",
            padding: 8,
            borderRadius: 8,
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
