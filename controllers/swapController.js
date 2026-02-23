const axios = require('axios');
const db = require('../db');

exports.swapCurrency = async (req, res) => {
    const { fromCurrency, toCurrency, amount, userId } = req.body;
    const feePercentage = 0.02; // 2% fee

    try {
        // Fetch conversion rates from CoinGecko
        const response = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${fromCurrency},${toCurrency}&vs_currencies=usd`);
        const fromRate = response.data[fromCurrency].usd;
        const toRate = response.data[toCurrency].usd;

        // Calculate conversion and fee
        const conversionAmount = (amount * fromRate) / toRate;
        const fee = conversionAmount * feePercentage;

        // Insert transaction into the DB
        const transaction = await db.query('INSERT INTO transactions (userId, fromCurrency, toCurrency, amount, fee) VALUES ($1, $2, $3, $4, $5) RETURNING *', [userId, fromCurrency, toCurrency, amount, fee]);

        res.status(200).json({ message: 'Swap successful', transaction });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while processing the swap' });
    }
};