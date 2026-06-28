import mongoose from 'mongoose';

const connectDB = async () => {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
        console.error('Missing MONGO_URI or MONGODB_URI in server/.env');
        process.exit(1);
    }
    try {
        await mongoose.connect(uri);
        console.log('db connected');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
