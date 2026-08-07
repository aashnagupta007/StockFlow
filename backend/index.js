require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const PORT = process.env.PORT || 8080;
const url = process.env.ATLASDB_URL;
const app = express();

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