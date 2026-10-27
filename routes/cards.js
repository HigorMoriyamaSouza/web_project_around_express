/*
 * Cards endpoints:
*/
const fs = require('fs');
const path = require('path');

//Path configuration:
const cardsPath = path.join(__dirname, '..', 'data', 'cards.json');

//Router configuration:
const cardsRouter = require('express').Router();


//List cards:
cardsRouter.get('/', (request, response) => {

  //Json file reading:
  fs.readFile(cardsPath, 'utf8', (error, data) => {

    //Reading - error treatment:
    if (error) {
      return response.status(500).json({
        message: 'Error reading: cards.json.'
      });
    }

    //Parsing - error treatment:
    try {
      const cards = JSON.parse(data);
      return response.status(200).json(cards);
    } catch (parseError) {
      return response.status(500).json({
        message: 'Error while parsing cards data to JSON format.'
      });
    }

  });

});

module.exports = cardsRouter;