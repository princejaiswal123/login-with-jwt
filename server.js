require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose')
   const jwt = require('jsonwebtoken')
  const passport = require('./auth/github')
 const session = require('express-session')

  const app = express() 

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err))

app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
  app.use(passport.initialize());
   app.use(passport.session())
  app.get('/', (req, res) => res.send('Home Page'));

    app.get('/auth/github', passport.authenticate('github', { session: false }))
   app.get('/auth/github/callback',
    passport.authenticate('github', { failureRedirect: '/', session: false }),
  (req, res) => {
        const token = jwt.sign({
      id: req.user._id,
        username: req.user.username,
      email: req.user.email,
    }, process.env.JWT_SECRET, { expiresIn: '1h' })
    res.json({ token })
  }
)
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
