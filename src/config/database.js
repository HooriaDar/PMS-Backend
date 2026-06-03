import 'dotenv/config';
import mongoose from 'mongoose';

const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cruddb';

  mongoose.set('bufferCommands', false);

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });
};

export default connectDatabase;
