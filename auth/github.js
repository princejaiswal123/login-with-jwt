const passport = require('passport')
  const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User')
   passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.GITHUB_CALLBACK,
  scope: ['user:email'],
},
         async (accessToken, refreshToken, profile, done) => {
        try {
      const email = profile.emails && profile.emails[0]?.value;
      let user = await User.findOne({ githubId: profile.id });

            if (!user) {
             user = await User.create({
          githubId: profile.id,
          username: profile.username,
          email: email || 'no-email@github.com'
        })
      }
        return done(null, user)
    } catch (err) { 
      return done(err, null)
    }
  }
))
module.exports = passport