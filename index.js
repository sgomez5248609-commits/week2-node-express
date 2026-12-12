require('dotenv').config();

const express = require('express');

const app = express();

const PORT =  Process.env.PORT || 3000;

app.use(express.json());

app.use(express.static('public'));

app.use((req, res,next) => {
    console.log(`${req.method} ${req.url}`)
    next();
});
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send('Name and email are required');
    }

    res.send(`Hello, ${name}!`);
});
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`user ${userId} profile`);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
