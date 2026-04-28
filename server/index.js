import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*', // For development purposes we allow all origins
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3001;

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // When a user starts typing
  socket.on('typing', (data) => {
    socket.broadcast.emit('typing', data);
  });

  // When a new message is sent
  socket.on('send_message', (data) => {
    // Broadcast message to everyone else
    socket.broadcast.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

app.get('/', (req, res) => res.send('Chat server is running.'));

httpServer.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
