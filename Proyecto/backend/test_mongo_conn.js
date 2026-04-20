const mongoose = require('mongoose');

const uri = 'mongodb://AaronGalaviz:111209@ac-d2x46fx-shard-00-00.xq0ry2d.mongodb.net:27017,ac-d2x46fx-shard-00-01.xq0ry2d.mongodb.net:27017,ac-d2x46fx-shard-00-02.xq0ry2d.mongodb.net:27017/?ssl=true&replicaSet=atlas-10xx8d-shard-0&authSource=admin&appName=Cluster0';

mongoose.connect(uri)
  .then(() => {
    console.log("Connected successfully using standard URI!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Connection failed:", err);
    process.exit(1);
  });
