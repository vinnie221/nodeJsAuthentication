
require('dotenv').config()
const express = require("express");
const app = express();
const connectDb = require('./database/db');
const PORT = process.env.PORT || 5000;
const authRoutes = require('./routes/auth_routes');
const homeRoutes = require('./routes/home_routes');
const adminRouter = require('./routes/admin_routes');
const uploadImageRoutes = require('./routes/image_routes');
const { fetchImages } = require('./controllers/image_controller');
const usersAuth = require('./middlewares/userAuth')

//connect to db
connectDb();

//middleware
app.use(express.json());

//routes here  (Like the entry point. when you call /api/users/register it will go to the '/get' in the book_root.js) 
app.use('/api/users', authRoutes);

app.use('/api/home', homeRoutes);

app.use('/api/admin', adminRouter);

app.use('/api/image', uploadImageRoutes);

app.use('/get', usersAuth, fetchImages);




app.listen(PORT, ()=>{
    console.log(`server listening to port ${PORT}`);
    
});