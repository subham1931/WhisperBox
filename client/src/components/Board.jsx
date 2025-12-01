import React, { useEffect, useRef, useState } from "react"
import { io } from "socket.io-client"

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:4000"

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

export default function Board() {
  const socketRef = useRef(null)
  const boardRef = useRef(null)
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const s = io(SOCKET_URL)
    socketRef.current = s

    s.on("board:init", (data) => setNotes(data))
    s.on("note:created", (note) => setNotes((n) => [...n, note]))
    s.on("note:updated", (updated) =>
      setNotes((prev) =>
        prev.map((n) => (n.id === updated.id ? { ...n, ...updated } : n))
      )
    )
    s.on("note:deleted", (id) =>
      setNotes((prev) => prev.filter((n) => n.id !== id))
    )

    return () => s.disconnect()
  }, [])

  const createNote = () => {
    const rect = boardRef.current.getBoundingClientRect()

    const note = {
      id: uid(),
      x: rect.width / 2 - 70,
      y: rect.height / 2 - 40,
      text: "New note",
      color: "#fef3c7",
    }

    setNotes((p) => [...p, note])
    socketRef.current.emit("note:create", note)
  }

  const updateNote = (id, patch) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch } : n))
    )
    socketRef.current.emit("note:update", { id, ...patch })
  }

  const deleteNote = (id) => {
    setNotes((p) => p.filter((n) => n.id !== id))
    socketRef.current.emit("note:delete", id)
  }

  const startDrag = (e, id) => {
    const el = e.currentTarget
    el.dataset.dragging = "true"
    el.dataset.startX = e.clientX
    el.dataset.startY = e.clientY

    const note = notes.find((n) => n.id === id)
    el.dataset.origX = note.x
    el.dataset.origY = note.y

    const onMove = (moveEvent) => {
      if (el.dataset.dragging !== "true") return
      const dx = moveEvent.clientX - Number(el.dataset.startX)
      const dy = moveEvent.clientY - Number(el.dataset.startY)
      updateNote(id, {
        x: Number(el.dataset.origX) + dx,
        y: Number(el.dataset.origY) + dy,
      })
    }

    const onUp = () => {
      el.dataset.dragging = "false"
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }

  return (
    <div>
      <button
        onClick={createNote}
        className="px-4 py-2 bg-blue-600 text-white rounded mb-3"
      >
        + Add Note
      </button>

      <div ref={boardRef} className="board-area">
        {notes.map((note) => (
          <div
            key={note.id}
            onMouseDown={(e) => startDrag(e, note.id)}
            className="note"
            style={{
              left: note.x,
              top: note.y,
              background: note.color,
            }}
          >
            <textarea
              className="w-full bg-transparent resize-none outline-none"
              value={note.text}
              onChange={(e) =>
                updateNote(note.id, { text: e.target.value })
              }
            />

            <button
              onClick={() => deleteNote(note.id)}
              className="text-xs px-2 py-1 border rounded mt-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
