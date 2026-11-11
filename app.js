/*
 * Server configuration:
*/
const express = require('express');
const mongoose = require('mongoose');
const { PORT = 3000 } = process.env;
const app = express();

app.listen(PORT, () => console.log(`App listening at port: ${PORT}`));

/*
 * Database conection:
*/
mongoose.connect('mongodb://localhost:27017/aroundb');

/*
 * Routers configuration:
*/
const cardsRouter = require('./routes/cards.js');
const usersRouter = require('./routes/users.js');

app.use(express.json());
app.use('/cards', cardsRouter);
app.use('/users', usersRouter);

/*
 * Handles requests to inexistent routes:
*/
app.use((request, response) => response.status(404).json({ message: "Request not found!" }));
