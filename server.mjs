// // server.mjs
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import './env.mjs';
// import Todo from "./src/models/Todos";

// const app = express();
// const PORT = process.env.PORT ?? 3000;
// const DB_NAME = process.env.DB_NAME ?? "todosdb";

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB Atlas
// mongoose
//   .connect(process.env.MONGODB_URI, { dbName: DB_NAME })
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err.message);
//     process.exit(1);
//   });

// // Root info
// app.get("/", (req, res) => {
//   res.type("text").send("Todo API (MongoDB): try GET /todos");
// });

// // CREATE (POST /todos)
// app.post("/todos", async (req, res) => {
//   try {
//     const { title, completed } = req.body;
//     if (!title) return res.status(400).json({ error: "title is required" });

//     const todo = await Todo.create({ title, completed });
//     res.status(201).json(todo);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // READ ALL (GET /todos)
// app.get("/todos", async (req, res) => {
//   const todos = await Todo.find().sort({ createdAt: -1 });
//   res.json(todos);
// });

// // READ ONE (GET /todos/:id)
// app.get("/todos/:id", async (req, res) => {
//   try {
//     const todo = await Todo.findById(req.params.id);
//     if (!todo) return res.status(404).json({ error: "Todo not found" });
//     res.json(todo);
//   } catch {
//     res.status(400).json({ error: "Invalid id format" });
//   }
// });

// // UPDATE (PUT /todos/:id)
// app.put("/todos/:id", async (req, res) => {
//   try {
//     const { title, completed } = req.body;
//     const updates = {};
//     if (title !== undefined) updates.title = title;
//     if (completed !== undefined) updates.completed = completed;

//     const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
//       new: true,
//       runValidators: true,
//     });

//     if (!todo) return res.status(404).json({ error: "Todo not found" });
//     res.json(todo);
//   } catch {
//     res.status(400).json({ error: "Invalid id or data" });
//   }
// });

// // DELETE (DELETE /todos/:id)
// app.delete("/todos/:id", async (req, res) => {
//   try {
//     const todo = await Todo.findByIdAndDelete(req.params.id);
//     if (!todo) return res.status(404).json({ error: "Todo not found" });
//     res.status(204).end();
//   } catch {
//     res.status(400).json({ error: "Invalid id format" });
//   }
// });

// app.listen(PORT, () =>
//   console.log(`🚀 Server running at http://localhost:${PORT}`)
// );


import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/models/config/db.mjs';  
import todoRoutes from './src/models/route/todoRoutes.mjs'; 
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
await connectDB(process.env.MONGO_URI);

// Routes
app.use('/todos', todoRoutes);

// Root info
app.get('/', (req, res) => {
  res.type('text').send('Todo API (MongoDB). Use /todos for CRUD operations.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
