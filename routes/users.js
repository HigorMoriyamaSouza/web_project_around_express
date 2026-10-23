/*
 * Users endpoints:
*/
const users = require('../data/users');

//Router configuration:
const usersRouter = require('express').Router();

//List users:
usersRouter.get('/listAll', (request, response) => {
  response.send(users);
});

//Find user by ID:
usersRouter.get('/findUser/:id', (request, response) => {
  const { id } = request.params;

  const searchedUser = users.find(user => user._id === id);

  if (!searchedUser) {
    return response.status(404).json({
      message: "User not found!"
    });
  }

  response.send(users.find(user => user._id === id));
});

module.exports = usersRouter;