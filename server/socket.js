const {
getBoard,
addNote,
updateNote,
deleteNote,
} = require('./store');


module.exports = function registerSocket(io) {
io.on('connection', (socket) => {
console.log('client connected:', socket.id);


// Send initial board
socket.emit('board:init', getBoard());


// Create
socket.on('note:create', (note) => {
addNote(note);
socket.broadcast.emit('note:created', note);
});


// Update
socket.on('note:update', (updated) => {
updateNote(updated);
socket.broadcast.emit('note:updated', updated);
});


// Delete
socket.on('note:delete', (id) => {
deleteNote(id);
socket.broadcast.emit('note:deleted', id);
});


socket.on('disconnect', () => {
console.log('client disconnected:', socket.id);
});
});
};