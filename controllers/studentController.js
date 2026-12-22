import Student from '../models/Student.js';

// POST - Add Student
export const addStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.send("Student Added Successfully");
    }
    catch (err) {
        res.status(400).send(err.message);
    }
};

// GET - Get All Students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    }
    catch (err) {
        res.status(500).send(err.message);
    }
};

// GET - Get Student By ID
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.json(student);
    }
    catch (err) {
        res.status(400).send(err.message);
    }
};

// PUT - Update Student
export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.json(student);
    }
    catch (err) {
        res.status(400).send(err.message);
    }
};

// PATCH - Partially Update Student
export const patchStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.json(student);
    }
    catch (err) {
        res.status(400).send(err.message);
    }
};

// DELETE - Delete Student
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.send("Student Deleted Successfully");
    }
    catch (err) {
        res.status(400).send(err.message);
    }
};