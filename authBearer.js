const express = require('express');
const app = express();
const PORT = 8001;

// Import middleware Bearer dari file terpisah
const authBearer = require('./bearer');

app.use(express.json());

// Root
app.get('/', (req, res) => {
    res.send('Hello, World');
});

// About → tanpa token
app.get('/api/about', (req, res) => {
    res.json([
        { id: 1, name: 'Andi', job: 'Senior Programmer' },
        { id: 2, name: 'Budi', job: 'Technical Report' },
        { id: 3, name: 'Cindy', job: 'Front-end Programmer' },
        { id: 4, name: 'Deli', job: 'UI/UX Designer' },
        { id: 5, name: 'Erlang', job: 'Marketing' }
    ]);
});

// Payments → pakai token
app.get('/api/payments', authBearer, (req, res) => {
    res.json([
        { id: 101, user: 'Andi', amount: 150000, status: 'Success', method: 'Bank Transfer' },
        { id: 102, user: 'Budi', amount: 250000, status: 'Pending', method: 'Credit Card' },
        { id: 103, user: 'Cici', amount: 50000, status: 'Failed', method: 'E-Wallet' }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
