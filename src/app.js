const express = require('express');
const logger = require('./middlewares/logger');
const usersRouter = require('./routes/users');
const catalogoRouter = require('./routes/videojuegos');
const app = express();


app.use(express.json()); 
app.use(logger);

//rutas
app.use('/videojuegos', catalogoRouter);

const PORT = 3500;

app.listen(PORT,
    () => {
        console.log('catalogo');
    }
);
