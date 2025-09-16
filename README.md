Feed Service with Redis Caching

A simple Node.js + Express + MongoDB + Redis project demonstrating how to implement caching for feeds (title + content).
This project follows a clean architecture approach (Repository → Service → Controller), keeping database and cache logic separated.

  Features : Get (http://localhost:3000/feeds/:id )
  
    1) if we hit this api first it checks the Redis Cache it its present it gives data from the Redis cache else 
    2) We will get data from the MongoDB database
    3) It helps to get the data retrival fast and the queries on DB will reduce  
  
  Tech Stack

    Backend: Node.js, Express
    Database: MongoDB
    Cache: Redis
    ORM: Mongoose
  
 Current Status : 

    Implemented:

      GET /feeds/:id → fetch feed with Redis cache-aside

    Future work:

      POST /feeds → Create a new feed and update cache.

      PUT /feeds/:id → Update a feed and refresh cache (cache invalidation).

      DELETE /feeds/:id → Delete a feed and remove from cache.

    Experiment with advanced Redis caching techniques:

      Write-through caching

      Write-behind caching

      Event-driven cache invalidation using MongoDB Change Streams + Redis Pub/Sub

  Learning Points

    * How caching improves API response time.

    * Why cache invalidation is necessary when DB changes.

    * Different caching strategies:

       -> Cache-aside

       -> Write-through

       -> Event-driven sync (MongoDB change streams + Redis pub/sub)
