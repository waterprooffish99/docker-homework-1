const express = require('express');
const app = express();
const port = 4000; // We will listen on port 4000 inside the box

app.get('/', (req, res) => {
  res.send('Hello Docker! This is my API.');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`API is running on port ${port}`);
});