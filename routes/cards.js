/*
 * Cards endpoints:
*/
const cards = require('../data/cards');

//Router configuration:
const cardsRouter = require('express').Router();

//List cards:
cardsRouter.get('/cards', (request, response) => {
  response.send(cards);
});


module.exports = cardsRouter;