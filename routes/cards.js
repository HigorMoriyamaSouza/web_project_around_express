/*
 * CARDS ENDPOINTS:
*/
const Card = require('../models/cards');

//Router configuration:
const cardsRouter = require('express').Router();

//CREATE:
cardsRouter.post('/', (request, response) => {
  const { name, link, owner } = request.body || {};

  Card.create({ name, link, owner })
    .then(card => response.status(201).send({ data: card }))
    .catch(error => (error.name === 'ValidationError')
      ? response.status(400).send({ message: 'Invalid card data!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(`Error: ${error}`)
    );
});

//LIST ALL:
cardsRouter.get('/', (request, response) => {
  Card.find()
    .then(allCards => response.status(200).send({ data: allCards }))
    .catch(error => response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error));
});

//DELETE:
cardsRouter.delete('/:id', (request, response) => {
  const { id } = request.params;

  Card.findByIdAndDelete(id)
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid card ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!'})
    );
});
module.exports = cardsRouter;