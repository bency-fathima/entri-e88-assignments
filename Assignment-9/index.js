const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const noteRoutes = require('./routes/noteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/notes', noteRoutes);

app.listen(PORT, () => {
  console.log(`Notes API running at http://localhost:${PORT}`);
});
