import express from 'express';

import {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    patchStudent,
    deleteStudent
} from '../controllers/studentController.js';

const router = express.Router();

// POST - Add Student
router.post('/', addStudent);

// GET - Get All Students
router.get('/', getStudents);

// GET - Get Student By ID
router.get('/:id', getStudentById);

// PUT - Update Student
router.put('/:id', updateStudent);

// PATCH - Partially Update Student
router.patch('/:id', patchStudent);

// DELETE - Delete Student
router.delete('/:id', deleteStudent);

export default router;