const userService = require("../services/userService");
 
async function populate(req, res) {
  try {
    await userService.populateUsers();
    res.json({ message: "Users inserted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
 
async function listUsers(req, res) {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
 
async function getUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userService.getUser(id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
 
module.exports = {
  populate,
  listUsers,
  getUser
};