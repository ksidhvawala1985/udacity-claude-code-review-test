function getUser(users, id) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return users[i];
    }
  }
  return null;
}

function calculateDiscount(price, discount) {
  return price - (price * discount / 100);
}

function getUserName(user) {
  if (user && user.name) {
    return user.name;
  }
  return "Unknown";
}

module.exports = {
  getUser,
  calculateDiscount,
  getUserName
};
