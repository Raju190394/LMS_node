require('dotenv').config();
const express = require('express');
require('express-async-errors'); // handle async errors
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { errorHandler } = require('./middlewares/errorHandler');
const userRoutes = require('./routes/userRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/api/v1/auth', require('./routes/auth'));

app.use('/api/users', userRoutes);
app.use('/api/students', studentRoutes);
// global error handler
app.use(errorHandler);

module.exports = app;
