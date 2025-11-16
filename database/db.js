
const mongoose = require("mongoose");

const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
          console.log("Db Connected");
         
    } catch (error) {
       console.error("mongo db connection failed ",error);
       process.exit(1);
    }
}

module.exports = connectDb;
