const jwt = require("jsonwebtoken")
const {redisClient} = require("../config/redis")    

async function authUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

        // 2. Check Redis blacklist
    const isBlacklisted = await redisClient.get(
        `blacklist:${token}`
    );

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Token is invalid."
        });
    }
    

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token."
        })
    }

}


module.exports = { authUser }