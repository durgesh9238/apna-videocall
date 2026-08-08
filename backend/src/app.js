import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    const connectionDb = await mongoose.connect("mongodb://durgeshrajak438_db_user:MZ2BnrsqOP27kEgY@ac-qkiia1a-shard-00-00.m9v4jj9.mongodb.net:27017,ac-qkiia1a-shard-00-01.m9v4jj9.mongodb.net:27017,ac-qkiia1a-shard-00-02.m9v4jj9.mongodb.net:27017/zoom?ssl=true&authSource=admin")

    console.log(`MONGO Connected DB HOst: ${connectionDb.connection.host}`)
    server.listen(app.get("port"), () => {
        console.log("LISTENIN ON PORT 8000")
    });



}



start();