const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// In-memory storage
let board = [];
const users = {}; // { socketId: { username, avatar, online } }
const friends = {}; // { username: [friendUsername] }
const messages = {}; // { chatKey: [message] } (chatKey = sorted usernames joined by '-')

// Helper to get chat key
const getChatKey = (user1, user2) => [user1, user2].sort().join('-');

io.on('connection', (socket) => {
    console.log('client connected:', socket.id);

    // --- BOARD EVENTS ---
    socket.emit('board:init', board);

    socket.on('note:create', (note) => {
        board.push(note);
        socket.broadcast.emit('note:created', note);
    });

    socket.on('note:update', (updated) => {
        board = board.map(n => (n.id === updated.id ? { ...n, ...updated } : n));
        socket.broadcast.emit('note:updated', updated);
    });

    socket.on('note:delete', (id) => {
        board = board.filter(n => n.id !== id);
        socket.broadcast.emit('note:deleted', id);
    });

    // --- CHAT EVENTS ---

    // Login
    socket.on('user:login', (username) => {
        // Simple login: just register the socket
        users[socket.id] = {
            username,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
            online: true
        };

        // Initialize friends list if not exists
        if (!friends[username]) {
            friends[username] = [];
        }

        // Notify user of success and send their friend list
        socket.emit('user:logged_in', { username });

        // Send updated friend list with status
        sendFriendList(socket, username);

        // Notify friends that this user is online
        notifyFriendsStatus(username, true);
    });

    // Add Friend
    socket.on('friend:add', (friendUsername) => {
        const currentUser = users[socket.id];
        if (!currentUser) return;

        const myUsername = currentUser.username;

        if (myUsername === friendUsername) {
            socket.emit('error', 'Cannot add yourself');
            return;
        }

        // In this simple version, adding a friend is one-way initially, 
        // but for chat to work best, we'll make it mutual automatically for simplicity
        if (!friends[myUsername].includes(friendUsername)) {
            friends[myUsername].push(friendUsername);
        }
        if (!friends[friendUsername]) friends[friendUsername] = [];
        if (!friends[friendUsername].includes(myUsername)) {
            friends[friendUsername].push(myUsername);
        }

        // Update both users' lists
        sendFriendList(socket, myUsername);

        // Find friend's socket and update their list too
        const friendSocketId = Object.keys(users).find(id => users[id].username === friendUsername);
        if (friendSocketId) {
            io.to(friendSocketId).emit('friend:list', getFriendListWithStatus(friendUsername));
        }
    });

    // Send Message
    socket.on('chat:send', ({ to, text }) => {
        const currentUser = users[socket.id];
        if (!currentUser) return;

        const from = currentUser.username;
        const chatKey = getChatKey(from, to);

        const message = {
            id: Date.now().toString(),
            text,
            sender: from,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: Date.now()
        };

        if (!messages[chatKey]) messages[chatKey] = [];
        messages[chatKey].push(message);

        // Send to sender (for confirmation/update)
        socket.emit('chat:message', { ...message, chatKey });

        // Send to recipient
        const recipientSocketId = Object.keys(users).find(id => users[id].username === to);
        if (recipientSocketId) {
            io.to(recipientSocketId).emit('chat:message', { ...message, chatKey });
        }
    });

    // Get History
    socket.on('chat:history', (otherUser) => {
        const currentUser = users[socket.id];
        if (!currentUser) return;

        const chatKey = getChatKey(currentUser.username, otherUser);
        const history = messages[chatKey] || [];
        socket.emit('chat:history', { with: otherUser, history });
    });

    socket.on('disconnect', () => {
        const user = users[socket.id];
        if (user) {
            console.log('user disconnected:', user.username);
            notifyFriendsStatus(user.username, false);
            delete users[socket.id];
        } else {
            console.log('client disconnected:', socket.id);
        }
    });
});

// Helpers
function getFriendListWithStatus(username) {
    const myFriends = friends[username] || [];
    return myFriends.map(friendName => {
        // Check if friend is online (has an active socket)
        const isOnline = Object.values(users).some(u => u.username === friendName);
        return {
            username: friendName,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${friendName}`,
            online: isOnline,
            status: isOnline ? "Online" : "Offline"
        };
    });
}

function sendFriendList(socket, username) {
    socket.emit('friend:list', getFriendListWithStatus(username));
}

function notifyFriendsStatus(username, isOnline) {
    // Find all people who have 'username' as a friend
    Object.keys(friends).forEach(potentialFriend => {
        if (friends[potentialFriend].includes(username)) {
            // If this person is currently connected, send them an update
            const friendSocketId = Object.keys(users).find(id => users[id].username === potentialFriend);
            if (friendSocketId) {
                io.to(friendSocketId).emit('friend:status', { username, online: isOnline });
            }
        }
    });
}

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));