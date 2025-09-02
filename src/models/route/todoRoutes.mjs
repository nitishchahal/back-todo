// src/routes/todoRoutes.mjs
import express from 'express';
import * as controller from '../controllers/todoControllers.mjs';


const router = express.Router();


router.get('/', controller.getAllTodos);
router.post('/', controller.createTodo);
router.get('/:id', controller.getTodoById);
router.put('/:id', controller.updateTodo);
router.delete('/:id', controller.deleteTodo);


export default router;