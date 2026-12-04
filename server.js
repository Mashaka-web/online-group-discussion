const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

let users = {};

io.on('connection', (socket) => {
  socket.on('join', (data) => {
    socket.username = data.name;
    users[socket.id] = { name: data.name, reg: data.reg, count: 0 };
    io.emit('message', { name: 'SYSTEM', text: `${data.name} amejiunga` });
    io.emit('participants', Object.values(users));
  });

  socket.on('chat', (text) => {
    if (users[socket.id]) users[socket.id].count++;
    io.emit('message', { name: socket.username, text: text });
    io.emit('participants', Object.values(users));
  });

  socket.on('disconnect', () => {
    delete users[socket.id];
    io.emit('participants', Object.values(users));
  });
});
server.listen(process.env.PORT || 3000, () => console.log('App inafanya kazi kwenye http://localhost:3000'));