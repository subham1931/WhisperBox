import React, { useState, useEffect, useRef } from "react"
import { io } from "socket.io-client"
import Chat from "./components/Chat"
import Login from "./components/Login"

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:4000"

export default function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const socketRef = useRef(null)

  useEffect(() => {
    // Initialize socket connection
    const s = io(SOCKET_URL)
    socketRef.current = s

    return () => s.disconnect()
  }, [])

  const handleLogin = (username) => {
    if (socketRef.current) {
      socketRef.current.emit("user:login", username)
      setCurrentUser(username)
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      {!currentUser ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Chat socket={socketRef.current} currentUser={currentUser} />
      )}
    </div>
  )
}
