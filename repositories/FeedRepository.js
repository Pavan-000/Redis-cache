const FeedModel = require("../infrastructure/db").Feed;

class FeedRepository {
    async getById(id){
        return await FeedModel.findById(id);
    }

    async create(data){
        return await FeedModel.create(data);
    }
};

module.exports = FeedRepository;