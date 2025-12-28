import React, { useState } from "react";
import Header from "./Components/Header"
import Sidebar from "./Components/Sidebar"
import Feed from "./Components/Feed"
import Widgets from "./Components/Widgets"
import Login from "./Components/Login"

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app" style={{background: "#f1f2f5", height: "100vh"}}>
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <>
          <Header />
          <div className="app_body" style={{display: "flex"}}>
            <Sidebar />
            <Feed />
            <Widgets />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
