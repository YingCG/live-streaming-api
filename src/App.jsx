import React, { useState } from 'react'
import './App.css'
import Join from './Join'
import Host from './Host'

function App() {

  const [page, setPage] = useState("home")
  return (
    <>
      <div>
        {page === "home" && (
          <>
          <h1>Live Stream Website</h1>
          <p>Host or Join a live room</p>
          <button onClick={() => setPage("host")}>Host</button>
          <button onClick={() => setPage("join")}>Join</button>
          </>
        )}
        {
          page === "host" && <Host onClick={() => setPage("home")}/>
        }
        {
        page === "join" && <Join onClick={() => setPage("home")}/>
        }
      </div>
    </>
  )
}

export default App
