import express, { application } from 'express';
const router = express.Router();
const app = express();

router.get('/', (req, res) => {
  res.send('Hello, World!');
});

router.get ('/greet', (req, res) => {
  const name = req.query.name || 'Guest';
  res.send(`Hello, ${name}!`);
});

router.post('/echo', (req, res) => {
  const message = req.body.message || 'No message provided';
  res.send(`You said: ${message}`);
});

export default router;