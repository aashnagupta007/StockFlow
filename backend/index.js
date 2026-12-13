require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const {HoldingModel} = require("./model/HoldingModel");
const {OrderModel} = require("./model/OrderModel");
const {PositionModel} = require("./model/PositionModel");

const PORT = process.env.PORT || 8080;
const url = process.env.ATLASDB_URL;
const app = express();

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

app.get("/allHoldings", authMiddleware, async(req, res)=> {
    let allHoldings = await HoldingModel.find({});
    res.json(allHoldings);
});

app.get("/allPositions", authMiddleware, async(req, res)=> {
    let allPositions = await PositionModel.find({});
    res.json(allPositions);
});

app.post("/placeOrder", authMiddleware, async (req, res) => {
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

        // Find existing holding
        let holding = await HoldingModel.findOne({ name });

        // BUY LOGIC
        if (mode === "BUY") {

            if (holding) {
                // Calculate new average price
                const totalQty = holding.qty + quantity;

                const newAvg =
                    (holding.avg * holding.qty +
                    stockPrice * quantity) / totalQty;

                holding.qty = totalQty;
                holding.avg = newAvg;
                holding.price = stockPrice;

                await holding.save();

            } else {
                // Create new holding
                const newHolding = new HoldingModel({
                    name: name,
                    qty: quantity,
                    avg: stockPrice,
                    price: stockPrice,
                    net: "0%",
                    day: "0%",
                });

                await newHolding.save();
            }
        }

        // SELL LOGIC
        else if (mode === "SELL") {

            // Check whether stock exists
            if (!holding) {
                return res.status(400).json({
                    message: "You don't own this stock",
                });
            }

            // Check available quantity
            if (holding.qty < quantity) {
                return res.status(400).json({
                    message: "Insufficient quantity",
                });
            }

            holding.qty -= quantity;
            holding.price = stockPrice;

            // Delete holding if all shares are sold
            if (holding.qty === 0) {
                await HoldingModel.deleteOne({
                    _id: holding._id,
                });
            } else {
                await holding.save();
            }
        }

        // Save order history
        const newOrder = new OrderModel({
            name,
            qty: quantity,
            price: stockPrice,
            mode,
        });

        await newOrder.save();

        return res.status(201).json({
            message: `${mode} order placed successfully`,
            order: newOrder,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Something went wrong",
        });
    }
});

app.get("/allOrders", authMiddleware, async (req, res) => {
    let allOrders = await OrderModel.find({});
    res.json(allOrders);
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