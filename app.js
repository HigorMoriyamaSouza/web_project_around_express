/*
 * Server configuration:
*/
const express = require('express');
const { PORT = 3000 } = process.env;
const app = express();

app.listen(PORT, () => console.log(`App listening at port: ${PORT}`));


/*
 * Routers configuration:
*/
const cardsRouter = require('./routes/cards.js');
const usersRouter = require('./routes/users.js');

app.use('/cards', cardsRouter);
app.use('/users', usersRouter);

/*
 * Handles requests to inexistent routes:
*/
app.use((request, response) => {
    return response.status(404).json({
      message: "Request not found!"
    });
});
