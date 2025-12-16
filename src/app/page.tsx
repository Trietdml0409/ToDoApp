import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "10px",
        }}
      >
        <div style={{ backgroundColor: "red", minWidth: "200px" }}>Sidebar</div>
        <div
          style={{
            flex: 1,
            backgroundColor: "blue",
            width: "100%",
          }}
        >
          Todo List
        </div>
      </main>
    </div>
  );
}
