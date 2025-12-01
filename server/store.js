let board = [];


module.exports = {
getBoard: () => board,


addNote: (note) => {
board.push(note);
},


updateNote: (updated) => {
board = board.map(n => n.id === updated.id ? { ...n, ...updated } : n);
},


deleteNote: (id) => {
board = board.filter(n => n.id !== id);
}
};