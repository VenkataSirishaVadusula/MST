// Simple Express app demonstrating routing and middleware (run: node express_app.js; install express: npm i express)
const express = require('express');
const morgan = require('morgan');
const app = express();
app.use(express.json());
app.use(morgan('dev'));

// middleware example: logging + custom header
app.use((req,res,next)=>{
  res.setHeader('X-App','IEKartDemo');
  next();
});

app.get('/', (req,res)=> res.sendFile(__dirname + '/Homepage.html'));

// route parameter example
app.get('/notes/:id', (req,res)=>{
  res.json({ id: req.params.id, note: 'Demo note content' });
});

// query parameter example
app.get('/search', (req,res)=>{
  res.json({ q: req.query.q || null });
});

// POST example (create)
app.post('/notes', (req,res)=>{
  const note = req.body;
  // simulate creation
  res.status(201).json({ created: true, note });
});

// error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = 3001;
app.listen(PORT, ()=> console.log(`Express app listening on http://localhost:${PORT}`));