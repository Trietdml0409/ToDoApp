export default function Sidebar() {
  return (
    <div style={{ backgroundColor: "red", minWidth: "200px", padding: "24px" }}>
      <h1>Task List</h1>
      <ul
        style={{
          backgroundColor: "gray",
          listStyle: "none",
          padding: 4,
          margin: 8,
          borderRadius: 8,
        }}
      >
        <li
          style={{
            padding: 4,
            margin: 8,
            borderRadius: 8,
            border: "1px solid yellow",
          }}
        >
          All Tasks
        </li>
        <li
          style={{
            padding: 4,
            margin: 8,
            borderRadius: 8,
            border: "1px solid black",
          }}
        >
          Favourite
        </li>
        <li
          style={{
            padding: 4,
            margin: 8,
            borderRadius: 8,
            border: "1px solid black",
          }}
        >
          Today
        </li>
        <li
          style={{
            padding: 4,
            margin: 8,
            borderRadius: 8,
            border: "1px solid black",
          }}
        >
          Completed
        </li>
      </ul>
      <div>Button add task #Triet</div>
    </div>
  );
}
