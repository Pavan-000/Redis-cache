class GetFeed {
    constructor (feedRepository, cacheRepository){
        this.feedRepository = feedRepository;
        this.cacheRepository = cacheRepository;
    }

    async execute(id){
        const cacheKey = `feed:${id}`;

        // 1 try redis
        const cacheFeed = await this.cacheRepository.get(cacheKey);

        if(cacheFeed){
            console.log("Served from redis");
            return {cacheFeed};
        }

        // 2 fetch from mongoDB
        const feed = await this.feedRepository.getById(id);
        if(!feed)  return null;

        // 3 save this to redis
        await this.cacheRepository.set(cacheKey, feed);

        console.log("served from MongoDB + cached");
        return {feed};
    }
};

module.exports = GetFeed;