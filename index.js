const express = require('express');
const app = express();
const port = 3000;

const items = ['Banana', 'StarApple', 'Starfruit'];

app.use(express.static('public'));
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Submit route
app.post('/submit', (req, res) => {
    const data = req.body;
    res.send(`Received: ${JSON.stringify(data)}`);
});

// Add item
app.post('/items', (req, res) => {
    const newItem = req.body.item;
    items.push(newItem);
    res.json(items);
});

// Get items
app.get('/items', (req, res) => {
    res.json(items);
});

// Home
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// About
app.get('/about', (req, res) => {
    res.send('About Us');
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});