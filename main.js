
const express= require('express');
// const db = require('./utils/db-connection');

const busRoutes= require('./routes/busRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());

  app.use(busRoutes);
  app.use(userRoutes);

app.listen(5000,()=>{
     
     console.log('Server is running');
})