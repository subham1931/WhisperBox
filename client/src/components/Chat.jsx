import React, { useState, useEffect, useRef } from "react"

// Icons
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
)

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gray-400">
    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 5.25V4.5Z" clipRule="evenodd" />
  </svg>
)

const VideoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gray-400">
    <path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z" />
  </svg>
)

const MoreIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gray-400">
    <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clipRule="evenodd" />
  </svg>
)

const PaperClipIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-400 rotate-45">
    <path strokeLinecap="round" strokeLinejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13" />
  </svg>
)

const ImageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
)

const SmileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
  </svg>
)

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-400">
    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
  </svg>
)

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

export default function Chat({ socket, currentUser }) {
  const [friends, setFriends] = useState([])
  const [activeChat, setActiveChat] = useState(null) // username of friend
  const [messages, setMessages] = useState({}) // { username: [msgs] }
  const [inputText, setInputText] = useState("")
  const [showAddFriend, setShowAddFriend] = useState(false)
  const [newFriendName, setNewFriendName] = useState("")
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!socket) return

    // Listen for friend list updates
    socket.on("friend:list", (list) => {
      setFriends(list)
    })

    // Listen for friend status updates
    socket.on("friend:status", ({ username, online }) => {
      setFriends((prev) =>
        prev.map((f) => (f.username === username ? { ...f, online, status: online ? "Online" : "Offline" } : f))
      )
    })

    // Listen for incoming messages
    socket.on("chat:message", (msg) => {
      const otherUser = msg.sender === currentUser ? activeChat : msg.sender // if I sent it, it's for activeChat, else it's from sender
      
      // We need to determine which chat history to update.
      // If I sent it, I know who I sent it to (activeChat).
      // If I received it, it's from msg.sender.
      // However, if I receive a message from someone I'm not currently chatting with, I still want to store it.
      
      const chatPartner = msg.sender === currentUser ? activeChat : msg.sender
      
      if (chatPartner) {
          setMessages((prev) => ({
            ...prev,
            [chatPartner]: [...(prev[chatPartner] || []), msg],
          }))
      }
    })

    // Listen for history
    socket.on("chat:history", ({ with: partner, history }) => {
      setMessages((prev) => ({
        ...prev,
        [partner]: history,
      }))
    })

    return () => {
      socket.off("friend:list")
      socket.off("friend:status")
      socket.off("chat:message")
      socket.off("chat:history")
    }
  }, [socket, currentUser, activeChat])

  useEffect(() => {
    if (activeChat && socket) {
      // Fetch history when switching chats
      if (!messages[activeChat]) {
         socket.emit("chat:history", activeChat)
      }
    }
  }, [activeChat, socket])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, activeChat])

  const handleAddFriend = (e) => {
    e.preventDefault()
    if (newFriendName.trim()) {
      socket.emit("friend:add", newFriendName.trim())
      setNewFriendName("")
      setShowAddFriend(false)
    }
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (inputText.trim() && activeChat) {
      socket.emit("chat:send", { to: activeChat, text: inputText.trim() })
      setInputText("")
    }
  }

  const activeFriend = friends.find(f => f.username === activeChat)

  return (
    <div className="flex h-screen w-full bg-[#f3f4f6] overflow-hidden font-sans">
      {/* Sidebar - App Navigation (Hidden on Mobile) */}
      <div className="hidden md:flex w-16 bg-white flex-col items-center py-6 gap-6 border-r border-gray-100 z-10 shadow-sm">
        <button 
          onClick={() => setShowAddFriend(true)}
          className="p-2 rounded-full hover:bg-gray-100"
          title="Add Friend"
        >
          <PlusIcon />
        </button>
        
        {/* Mock App Icons */}
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition">in</div>
        <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition">Slack</div>
      </div>

      {/* Chat List (Hidden on Mobile if Chat Active) */}
      <div className={`${activeChat ? 'hidden md:flex' : 'flex'} w-full md:w-80 bg-[#f3f4f6] flex-col border-r border-gray-200`}>
        <div className="p-6 pb-2">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Chats</h1>
            <div className="flex items-center gap-2">
               <div className="text-sm text-gray-500">Hi, {currentUser}</div>
               {/* Mobile Add Friend Button */}
               <button 
                  onClick={() => setShowAddFriend(true)}
                  className="md:hidden p-1 rounded-full hover:bg-gray-200"
                >
                  <PlusIcon />
               </button>
            </div>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search Chats" 
              className="w-full bg-white rounded-full py-3 pl-4 pr-10 text-sm focus:outline-none shadow-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 custom-scrollbar">
          {friends.length === 0 && (
             <div className="text-center text-gray-400 mt-10">
                <p>No friends yet.</p>
                <button onClick={() => setShowAddFriend(true)} className="text-blue-500 hover:underline mt-2">Add someone</button>
             </div>
          )}
          {friends.map((user) => (
            <div 
              key={user.username}
              onClick={() => setActiveChat(user.username)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${
                activeChat === user.username ? "bg-white shadow-sm" : "hover:bg-white/50"
              }`}
            >
              <div className="relative">
                <img src={user.avatar} alt={user.username} className="w-12 h-12 rounded-full bg-gray-200" />
                {user.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{user.username}</h3>
                <p className="text-sm text-gray-500 truncate">{user.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window (Hidden on Mobile if No Chat Active) */}
      <div className={`${!activeChat ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-[#f3f4f6]`}>
        {activeChat ? (
          <>
            {/* Header */}
            <div className="h-20 bg-[#f3f4f6] flex items-center justify-between px-4 md:px-8 border-b border-gray-200/50">
              <div className="flex items-center gap-4">
                {/* Back Button for Mobile */}
                <button 
                  onClick={() => setActiveChat(null)}
                  className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-200 rounded-full"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                  </svg>
                </button>

                <img src={activeFriend?.avatar} alt={activeChat} className="w-10 h-10 rounded-full bg-gray-200" />
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">{activeChat}</h2>
                  <p className="text-xs text-gray-500">{activeFriend?.status || "Offline"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:gap-6">
                <div className="hidden md:block"><SearchIcon /></div>
                <PhoneIcon />
                <VideoIcon />
                <MoreIcon />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8">
              {(messages[activeChat] || []).map((msg) => {
                const isMe = msg.sender === currentUser
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                    <span className="text-xs text-gray-500 mb-2">{msg.time}</span>
                    <div className={`flex items-end gap-2 md:gap-4 max-w-[85%] md:max-w-[70%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                      {!isMe && (
                        <img src={activeFriend?.avatar} alt="Sender" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 mb-1" />
                      )}
                      
                      <div 
                        className={`p-3 md:p-4 rounded-2xl text-[14px] md:text-[15px] leading-relaxed shadow-sm ${
                          isMe 
                            ? "bg-[#f3e8f3] text-gray-800 rounded-br-none" 
                            : "bg-[#dbeafe] text-gray-800 rounded-bl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6">
              <form onSubmit={handleSendMessage} className="bg-white rounded-[2rem] p-2 pl-4 md:pl-6 flex items-center shadow-sm">
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Message..." 
                  className="flex-1 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm md:text-base"
                />
                <div className="flex items-center gap-2 md:gap-4 px-2 md:px-4">
                  <button type="button" className="hidden md:block hover:bg-gray-100 p-2 rounded-full transition">
                    <PaperClipIcon />
                  </button>
                  <button type="button" className="hidden md:block hover:bg-gray-100 p-2 rounded-full transition">
                    <ImageIcon />
                  </button>
                  <button type="button" className="hover:bg-gray-100 p-2 rounded-full transition">
                    <SmileIcon />
                  </button>
                  <button type="submit" className="ml-1 md:ml-2 hover:scale-110 transition">
                    <SendIcon />
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <span className="hidden md:inline">Select a chat to start messaging</span>
            <span className="md:hidden">Select a chat from the list</span>
          </div>
        )}
      </div>

      {/* Add Friend Modal */}
      {showAddFriend && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-sm">
            <h3 className="text-xl font-bold mb-4 text-gray-900">Add Friend</h3>
            <form onSubmit={handleAddFriend}>
              <input
                type="text"
                value={newFriendName}
                onChange={(e) => setNewFriendName(e.target.value)}
                placeholder="Enter username"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <div className="flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddFriend(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

