import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/collegeDB');

        console.log("MongoDB Connected Successfully");
    }
    catch (err) {
        console.log("MongoDB Connection Error:", err.message);
        process.exit(1);
    }
};

export default connectDB;