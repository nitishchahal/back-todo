// src/models/Todo.mjs
import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    details: { type: String, trim: true },            // Additional task description
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' }, // Optional priority
    dueDate: { type: Date },                          // Optional due date
    completed: { type: Boolean, default: false },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

// Prevent model overwrite errors in watch/dev environments
export default mongoose.models.Todo || mongoose.model('Todo', todoSchema);
