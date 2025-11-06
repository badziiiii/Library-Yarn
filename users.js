let users = [];

const isValid = (username) => {
  return users.filter((user) => user.username === username).length === 0;
};

const authenticatedUser = (username, password) => {
  return users.filter((user) => user.username === username && user.password === password).length > 0;
};

module.exports = { users, isValid, authenticatedUser };
