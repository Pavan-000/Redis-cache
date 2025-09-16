const redisClient = require("../infrastructure/redis");

class CacheRepository {
    async get(key){
        const value = await redisClient.get(key);
        return value ? JSON.parse(value) : null;
    }
    async set(key, value, ttl = 60){
        await redisClient.setEx(key, ttl, JSON.stringify(value));
    } 
};

module.exports = CacheRepository;