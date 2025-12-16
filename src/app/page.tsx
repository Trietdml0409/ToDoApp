import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import TodoList from "@/components/TodoList";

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
        {/* <div style={{ backgroundColor: "red", minWidth: "200px" }}>

        </div> */}
        <Sidebar />
        {/* <div
          style={{
            flex: 1,
            backgroundColor: "blue",
            width: "100%",
          }}
        >
          Todo List
        </div> */}
        <TodoList />
      </main>
    </div>
  );
}
