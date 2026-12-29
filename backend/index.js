require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const {HoldingModel} = require("./model/HoldingModel");
const {OrderModel} = require("./model/OrderModel");
const {PositionModel} = require("./model/PositionModel");
const {FundsModel} = require("./model/FundsModel");

const PORT = process.env.PORT || 8080;
const url = process.env.ATLASDB_URL;
const app = express();
const stockRoute = require("./routes/StockRoute");

//Implementing JWT authentication
const User = require("./model/UserModel");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/AuthRoute");
const { authMiddleware } = require("./middlewares/AuthMiddleware");

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use(bodyParser.json());
app.use(cookieParser());
app.use("/", authRoute);

/*
app.get("/addHoldings", async(req, res)=> {
    let dummyHoldings = [
        {
            name: "BHARTIARTL",
            qty: 2,
            avg: 538.05,
            price: 541.15,
            net: "+0.58%",
            day: "+2.99%",
        },
        {
            name: "HDFCBANK",
            qty: 2,
            avg: 1383.4,
            price: 1522.35,
            net: "+10.04%",
            day: "+0.11%",
        },
        {
            name: "HINDUNILVR",
            qty: 1,
            avg: 2335.85,
            price: 2417.4,
            net: "+3.49%",
            day: "+0.21%",
        },
        {
            name: "INFY",
            qty: 1,
            avg: 1350.5,
            price: 1555.45,
            net: "+15.18%",
            day: "-1.60%",
            isLoss: true,
        },
        {
            name: "ITC",
            qty: 5,
            avg: 202.0,
            price: 207.9,
            net: "+2.92%",
            day: "+0.80%",
        },
        {
            name: "KPITTECH",
            qty: 5,
            avg: 250.3,
            price: 266.45,
            net: "+6.45%",
            day: "+3.54%",
        },
        {
            name: "M&M",
            qty: 2,
            avg: 809.9,
            price: 779.8,
            net: "-3.72%",
            day: "-0.01%",
            isLoss: true,
        },
        {
            name: "RELIANCE",
            qty: 1,
            avg: 2193.7,
            price: 2112.4,
            net: "-3.71%",
            day: "+1.44%",
        },
        {
            name: "SBIN",
            qty: 4,
            avg: 324.35,
            price: 430.2,
            net: "+32.63%",
            day: "-0.34%",
            isLoss: true,
        },
        {
            name: "SGBMAY29",
            qty: 2,
            avg: 4727.0,
            price: 4719.0,
            net: "-0.17%",
            day: "+0.15%",
        },
        {
            name: "TATAPOWER",
            qty: 5,
            avg: 104.2,
            price: 124.15,
            net: "+19.15%",
            day: "-0.24%",
            isLoss: true,
        },
        {
            name: "TCS",
            qty: 1,
            avg: 3041.7,
            price: 3194.8,
            net: "+5.03%",
            day: "-0.25%",
            isLoss: true,
        },
        {
            name: "WIPRO",
            qty: 4,
            avg: 489.3,
            price: 577.75,
            net: "+18.08%",
            day: "+0.32%",
        },
    ];

    dummyHoldings.forEach((holding)=> {
        let newHolding = new HoldingModel({
            name: holding.name,
            qty: holding.qty,
            avg: holding.avg,
            price: holding.price,
            net: holding.net,
            day: holding.day,
        });

        newHolding.save();
    });

    res.send("Holdings added");
});

app.get("/addPositions", async(req, res)=> {
    let dummyPositions = [
        {
            product: "CNC",
            name: "EVEREADY",
            qty: 2,
            avg: 316.27,
            price: 312.35,
            net: "+0.58%",
            day: "-1.24%",
            isLoss: true,
        },
        {
            product: "CNC",
            name: "JUBLFOOD",
            qty: 1,
            avg: 3124.75,
            price: 3082.65,
            net: "+10.04%",
            day: "-1.35%",
            isLoss: true,
        },
    ];

    dummyPositions.forEach((position)=> {
        let newPosition = new PositionModel({
            product: position.product,
            name: position.name,
            qty: position.qty,
            avg: position.avg,
            price: position.price,
            net: position.net,
            day: position.day,
            isLoss: position.isLoss,
        });

        newPosition.save();
    });

    res.send("Positions added");
});
*/

app.use("/api/stocks", stockRoute);

app.get("/allHoldings", authMiddleware, async(req, res)=> {
    let allHoldings = await HoldingModel.find({
        userId: req.user
    });
    res.json(allHoldings);
});

app.get("/allPositions", authMiddleware, async(req, res)=> {
    let allPositions = await PositionModel.find({
        userId: req.user
    });
    res.json(allPositions);
});

app.post("/placeOrder", authMiddleware, async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { name, qty, price, mode } = req.body;

        // Validate order details
        if (
            !name ||
            !Number.isSafeInteger(Number(qty)) ||
            Number(qty) <= 0 ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0 ||
            !["BUY", "SELL"].includes(mode)
        ) {
            return res.status(400).json({
                message: "Invalid order details",
            });
        }

        const quantity = Number(qty);
        const stockPrice = Number(price);
        const totalAmount = quantity * stockPrice;

        if (!Number.isFinite(totalAmount)) {
            return res.status(400).json({
                message: "Invalid transaction amount",
            });
        }

        let newOrder;

        await session.withTransaction(async () => {

            // Find user's funds
            const funds = await FundsModel.findOne({
                userId: req.user
            }).session(session);

            if (!funds) {
                throw new Error("Funds account not found");
            }

            // Find existing holding
            let holding = await HoldingModel.findOne({
                name,
                userId: req.user
            }).session(session);

            // BUY LOGIC
            if (mode === "BUY") {

                // Available cash is the remaining balance
                const availableCash = funds.balance;

                if (availableCash < totalAmount) {
                    throw new Error("Insufficient available cash");
                }

                // Deduct funds
                funds.balance -= totalAmount;
                await funds.save({ session });

                if (holding) {
                    const totalQty = holding.qty + quantity;

                    const newAvg =
                        (holding.avg * holding.qty +
                        stockPrice * quantity) / totalQty;

                    holding.qty = totalQty;
                    holding.avg = newAvg;
                    holding.price = stockPrice;

                    await holding.save({ session });

                } else {
                    const newHolding = new HoldingModel({
                        name,
                        qty: quantity,
                        avg: stockPrice,
                        price: stockPrice,
                        net: "0%",
                        day: "0%",
                        userId: req.user
                    });

                    await newHolding.save({ session });
                }
            }

            // SELL LOGIC
            else if (mode === "SELL") {

                if (!holding) {
                    throw new Error("You don't own this stock");
                }

                if (holding.qty < quantity) {
                    throw new Error("Insufficient quantity");
                }

                holding.qty -= quantity;
                holding.price = stockPrice;

                // Delete holding if all shares are sold
                if (holding.qty === 0) {
                    await HoldingModel.deleteOne({
                        _id: holding._id,
                        userId: req.user
                    }).session(session);

                } else {
                    await holding.save({ session });
                }

                // Credit funds
                funds.balance += totalAmount;
                await funds.save({ session });
            }

            // Update positions
            let position = await PositionModel.findOne({
                name,
                userId: req.user
            }).session(session);

            if (mode === "BUY") {
                if (position) {
                    const totalQty = position.qty + quantity;

                    position.avg =
                        (position.avg * position.qty + stockPrice * quantity) / totalQty;

                    position.qty = totalQty;
                    position.price = stockPrice;
                } else {
                    position = new PositionModel({
                        product: "CNC",
                        name,
                        qty: quantity,
                        avg: stockPrice,
                        price: stockPrice,
                        net: "0%",
                        day: "0%",
                        isLoss: false,
                        userId: req.user
                    });
                }

                await position.save({ session });

            } else if (mode === "SELL") {
                position.qty -= quantity;
                position.price = stockPrice;

                if (position.qty === 0) {
                    await PositionModel.deleteOne({
                        _id: position._id,
                        userId: req.user
                    }).session(session);
                } else {
                    await position.save({ session });
                }
            }

            // Save order history
            newOrder = new OrderModel({
                name,
                qty: quantity,
                price: stockPrice,
                mode,
                userId: req.user
            });

            await newOrder.save({ session });
        });

        return res.status(201).json({
            message: `${mode} order placed successfully`,
            order: newOrder,
        });

    } catch (error) {
        console.log(error);

        const statusCode =
            error.message === "Insufficient available cash" ||
            error.message === "Insufficient quantity" ||
            error.message === "You don't own this stock"
                ? 400
                : 500;

        return res.status(statusCode).json({
            message: error.message || "Something went wrong",
        });

    } finally {
        await session.endSession();
    }
});

app.get("/allOrders", authMiddleware, async (req, res) => {
    let allOrders = await OrderModel.find({
        userId: req.user
    });
    res.json(allOrders);
});


app.get("/funds", authMiddleware, async (req, res) => {
    try {
        let funds = await FundsModel.findOne({
            userId: req.user
        });

        // Create funds document for new users
        if (!funds) {
            funds = new FundsModel({
                userId: req.user,
                balance: 0
            });

            await funds.save();
        }

        // Fetch logged-in user's holdings
        const holdings = await HoldingModel.find({
            userId: req.user
        });

        // Calculate used margin
        const usedMargin = holdings.reduce((total, holding) => {
            return total + (holding.qty * holding.avg);
        }, 0);

        // Available cash is remaining balance
        const availableMargin = funds.balance;
        const availableCash = funds.balance;

        res.json({
            balance: funds.balance,
            usedMargin,
            availableMargin,
            availableCash
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.post("/addFunds", authMiddleware, async (req, res) => {
    try {
        const amount = Number(req.body.amount);

        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({
                message: "Invalid amount"
            });
        }

        let funds = await FundsModel.findOne({
            userId: req.user
        });

        if (!funds) {
            funds = new FundsModel({
                userId: req.user,
                balance: 0
            });
        }

        funds.balance += amount;
        await funds.save();

        res.json({
            message: "Funds added successfully",
            balance: funds.balance
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.post("/withdrawFunds", authMiddleware, async (req, res) => {
    try {
        const amount = Number(req.body.amount);

        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({
                message: "Invalid amount"
            });
        }

        let funds = await FundsModel.findOne({
            userId: req.user
        });

        if (!funds || funds.balance < amount) {
            return res.status(400).json({
                message: "Insufficient funds"
            });
        }

        funds.balance -= amount;
        await funds.save();

        res.json({
            message: "Funds withdrawn successfully",
            balance: funds.balance
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

async function main(){
    try{
        await mongoose.connect(process.env.ATLASDB_URL);
        console.log("Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`App listening on port ${PORT}`);
        });
    } 
    catch(err){
        console.log(err);
    }
}

main();