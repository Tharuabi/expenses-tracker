const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectdb = require('./config/db.js');
dotenv.config();
connectdb();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT|| 5000;
app.use("/api/expenses", require("./routes/expensesRoutes"));

app.listen(PORT,()=>{
   console.log(`Server running on port ${PORT}`);

});