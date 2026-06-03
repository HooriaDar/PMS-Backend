import 'dotenv/config';
import app from './app.js';
import connectDatabase from './config/database.js';

const port = Number(process.env.PORT || 5000);

app.listen(port, () => {
  console.log(`CRUD app running at http://localhost:${port}`);
});

connectDatabase()
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((error) => {
    console.error('MongoDB connection failed. Product routes will not work until MongoDB is available.');
    console.error(error.message);
  });
