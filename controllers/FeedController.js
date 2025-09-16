const CacheRepository = require("../repositories/CacheRepository");
const FeedRepository = require("../repositories/FeedRepository");
const GetFeed = require("../usecases/GetFeed");

const feedRepo = new FeedRepository();
const cacheRepo = new CacheRepository();
const getFeed = new GetFeed(feedRepo, cacheRepo);

class FeedController {
    static async getFeed(req, res) {
        try {
            const { id } = req.params;
            const feed = await getFeed.execute(id);

            if(!feed)
                return res.status(404).json({message : "Not Found"});

            res.json(feed);
        } catch (error) {
            console.log(error);
            res.json(500).json({error : "Internal Server Error"});
        }
    }
};

module.exports = FeedController;