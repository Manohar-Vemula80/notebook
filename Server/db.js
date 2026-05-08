const mongoose = require('mongoose');

const mongoURI = process.env.MONGO_URI || "mongodb://manoharvemula57_db_user:rk0DcN32zYrlO9sa@ac-crvoay7-shard-00-00.r9cae19.mongodb.net:27017,ac-crvoay7-shard-00-01.r9cae19.mongodb.net:27017,ac-crvoay7-shard-00-02.r9cae19.mongodb.net:27017/?ssl=true&replicaSet=atlas-tbhsc5-shard-0&authSource=admin&appName=Cluster0";
const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

module.exports = connectToMongo;
