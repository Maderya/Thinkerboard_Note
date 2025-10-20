import ratelimit from "../src/config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        /**
         * await ratelimit.limit(param)
         * param should be filled with each user id
         * so for each user, has its own limiter
         * but it will need additional feature like account or something to identify each user
         * 
         */

        const { success } = await ratelimit.limit("my-limit-key");

        if (!success) {
            return res.status(429).json({ Message: "too many request, try again later" });
        }

        // will do this if condition not trigger rate limit
        next();
    } catch (error) {
        console.error("error rate limiter : ", error);
    }
}

export default rateLimiter;