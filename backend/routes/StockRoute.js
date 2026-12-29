const express = require("express");
const router = express.Router();
const {HoldingModel} = require("../model/HoldingModel");
const {authMiddleware} = require("../middlewares/AuthMiddleware");

const YahooFinance = require("yahoo-finance2").default;
const yahooFinance = new YahooFinance();
const stockSymbols = {
    INFY: "INFY.NS",
    ONGC: "ONGC.NS",
    TCS: "TCS.NS",
    KPITTECH: "KPITTECH.NS",
    QUICKHEAL: "QUICKHEAL.NS",
    WIPRO: "WIPRO.NS",
    "M&M": "M&M.NS",
    RELIANCE: "RELIANCE.NS",
    HUL: "HINDUNILVR.NS"
};

// Get stock quote
router.get("/quote/:symbol", async (req, res) => {
    try {
        const symbol = req.params.symbol.toUpperCase();

        const quote = await yahooFinance.quote(symbol);

        res.json({
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            change: quote.regularMarketChange,
            changePercent: quote.regularMarketChangePercent,
            previousClose: quote.regularMarketPreviousClose
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Unable to fetch stock price"
        });
    }
});


router.post("/quotes", async (req, res) => {
    try {
        const { symbols } = req.body;

        if (!Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                message: "Please provide stock symbols"
            });
        }

        const quotes = await Promise.all(
            symbols.map(async (symbol) => {
                try {
                    const quote = await yahooFinance.quote(symbol);

                    return {
                        symbol: quote.symbol,
                        price: quote.regularMarketPrice,
                        change: quote.regularMarketChange,
                        changePercent: quote.regularMarketChangePercent,
                        previousClose: quote.regularMarketPreviousClose
                    };
                } catch (error) {
                    return {
                        symbol,
                        error: "Unable to fetch quote"
                    };
                }
            })
        );

        res.json(quotes);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

router.get("/holdings-quotes", authMiddleware, async (req, res) => {
    try {
        // Get holdings of the logged-in user
        const allHoldings = await HoldingModel.find({
            userId: req.user
        });

        // Convert holding names into Yahoo Finance symbols
        const symbols = allHoldings
            .map((stock) => stockSymbols[stock.name])
            .filter(Boolean);

        // Fetch quotes
        const quotes = await Promise.all(
            symbols.map(async (symbol) => {
                try {
                    const quote = await yahooFinance.quote(symbol);

                    return {
                        symbol: quote.symbol,
                        price: quote.regularMarketPrice,
                        change: quote.regularMarketChange,
                        changePercent: quote.regularMarketChangePercent,
                        previousClose: quote.regularMarketPreviousClose
                    };
                } catch (error) {
                    return {
                        symbol,
                        error: "Unable to fetch quote"
                    };
                }
            })
        );

        res.json(quotes);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Unable to fetch holdings prices"
        });
    }
});

module.exports = router;