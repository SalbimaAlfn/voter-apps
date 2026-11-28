const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

const election = {
  name: 'Campus Chief Election',
  status: 'not open',
  candidates: [],
  results: [],
};

app.get('/', (req, res) => {
  res.render('home', { election });
});

app.get('/login', (req, res) => {
  res.render('login', { election, sent: false, message: '' });
});

app.post('/login', (req, res) => {
  const { email, token } = req.body;

  if (req.query.step === 'send') {
    if (!email || !email.includes('@')) {
      return res.render('login', { election, sent: false, message: 'Enter a valid email address.' });
    }
    return res.render('login', {
      election,
      sent: true,
      message: 'If this email is eligible, a token has been sent.',
    });
  }

  if (!token) {
    return res.render('login', { election, sent: true, message: 'Enter the token from your email.' });
  }

  return res.render('login', {
    election,
    sent: true,
    message: 'Login is not connected to the election server yet.',
  });
});

app.get('/candidates', (req, res) => {
  res.render('candidates', { election });
});

app.get('/vote', (req, res) => {
  res.render('vote', { election, message: '' });
});

app.post('/vote', (req, res) => {
  res.render('vote', {
    election,
    message: 'Voting is not connected to the election server yet.',
  });
});

app.get('/result', (req, res) => {
  res.render('result', { election });
});

app.listen(port, () => {
  console.log(`Frontend prototype on http://localhost:${port}`);
});
