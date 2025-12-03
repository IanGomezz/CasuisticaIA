const express = require('express');
const cors = require('cors');
const apiRoutes = require('./src/routes/api');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Versionado de API (Best Practice)
app.use('/api/v1', apiRoutes);

app.listen(PORT, () => {
    console.log(`Microservicio QA v1 corriendo en puerto ${PORT}`);
});