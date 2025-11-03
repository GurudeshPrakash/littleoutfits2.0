import express from 'express';
import { registerUser,loginUser,getLatestUser,deleteUser } from '../controllers/userController.js';


const router = express.Router();

// POST route to register user
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get("/latest", getLatestUser);
router.delete('/:id', deleteUser);

export default router;
