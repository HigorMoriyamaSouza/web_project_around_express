/*
 * Users endpoints:
*/
const fs = require('fs');
const path = require('path');

//Path configuration:
const usersPath = path.join(__dirname, '..', 'data', 'users.json');

//Router configuration:
const usersRouter = require('express').Router();

//List users:
usersRouter.get('/', (request, response) => {
  //Json file reading:
  fs.readFile(usersPath, 'utf8', (error, data) => {

    //Reading - error treatment:
    if (error) {
      return response.status(500).json({
        message: 'Error reading: users.json.'
      });
    }

    //Parsing - error treatment:
    try {
      const users = JSON.parse(data);
      return response.status(200).json(users);
    } catch (parseError) {
      return response.status(500).json({
        message: 'Error while parsing users data to JSON format.'
      });
    }

  });
});

//Find user by ID:
usersRouter.get('/:id', (request, response) => {
  const { id } = request.params;

  //Json file reading:
  fs.readFile(usersPath, 'utf8', (error, data) => {

    //Reading - error treatment:
    if (error) {
      return response.status(500).json({
        message: 'Error reading: users.json.'
      });
    }

    //Parsing - error treatment:
    try {
      const users = JSON.parse(data);
      const searchedUser = users.find(user => user._id === id);

      //User not found - error treatment:
      if (!searchedUser) {
        return response.status(404).json({
          message: "User not found!"
        });
      }

      return response.status(200).json(searchedUser);
    } catch (parseError) {
      return response.status(500).json({
        message: 'Error while parsing users data to JSON format.'
      });
    }

  });
});

module.exports = usersRouter;