const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const User = require('./usermodel');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Read - Get all users and render the page
app.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.render("index", { users });
  } catch (err) {
    res.status(500).send('Error fetching users');
  }
});

// Create - Add a new user
app.post('/create', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    await User.create({ name, email, password });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error creating user');
  }
});

// Delete - Remove a user
app.get('/delete/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error deleting user');
  }
});

// Update - Show edit form
app.get('/edit/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.render('edit', { user });
  } catch (err) {
    res.status(500).send('Error finding user');
  }
});

// Update - Process edit
app.post('/update/:id', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    await User.findByIdAndUpdate(req.params.id, { name, email, password });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error updating user');
  }
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});