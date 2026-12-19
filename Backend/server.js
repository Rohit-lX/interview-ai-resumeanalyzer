
require("dotenv").config()

const app = require("./src/app")
const connectToDB = require("./src/config/database")
const { connectRedis } = require("./src/config/redis");

async function startServer() {
    await connectToDB();
    await connectRedis();

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}

startServer();