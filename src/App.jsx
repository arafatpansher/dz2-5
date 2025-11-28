import React from "react";
import UserList from "./UserList";
import "antd/dist/reset.css";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Список пользователей</h1>
      <UserList />
    </div>
  );
}

export default App;
