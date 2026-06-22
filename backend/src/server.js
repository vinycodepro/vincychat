//this is the file that starts the server and import the app from app.js
import express from 'express';

const app = express();
app.use(express.json());
import firstRouter from './routes/first.js';

app.use('/first', firstRouter);

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
