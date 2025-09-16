const { createClient } = require("redis");

const client = createClient({
    socket  : {
        host: "127.0.0.1", // or your Redis host
        port: 6379
    },
    // password : 
});

client.on("error", (err) =>  console.log("connection error : ", err));

(async () => {
    await client.connect();
    console.log("Redis Connected...")
})();

module.exports = client;