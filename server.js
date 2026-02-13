const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.get('/api/rate', (req, res) => {
    // Logic to fetch rate from CoinGecko
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});