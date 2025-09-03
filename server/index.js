import express from "express";
import logger from "morgan";
import { Server } from "socket.io";
import { createServer } from "http";

const PORT = process.env.PORT || 3000;
const app = express();

const httpServer = createServer(app);
const io = new Server(httpServer);
io.on("connection", (socket) => {
  console.log("a user is connected");
  socket.on("disconnect", () => {
    console.log("an user has disconnect");
  });

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});

app.use(logger("dev"));
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/client/index.html");
});
httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
