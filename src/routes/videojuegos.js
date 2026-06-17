const express = require('express');
const router = express.Router();

let videojuegos = [ 

{
    id: 1,
    titulo:'mario bross',
    genero:'plataforma',
    anio:1985,
    clasificacion:'lala'

},
{
    id: 2,
    titulo:'mario bross',
    genero:'plataforma',
    anio:1985,
    clasificacion:'lalo'

},
{
    id: 3,
    titulo:'mario bross',
    genero:'plataforma',
    anio:1985,
    clasificacion:'lula'

},
{
    id: 4,
    titulo:'mario bross',
    genero:'plataforma',
    anio:1985,
    clasificacion:'lola'

},
{
    id: 5,
    titulo:'mario bross',
    genero:'plataforma',
    anio:1985,
    clasificacion:'lila'

},


];
router.get('/', (req, res) => {
    res.json(videojuegos);
});

router.get('/:id', (req, res) => {
    const videojuego = videojuegos.find(
        p => p.id === parseInt(req.params.id)
    );
    if (!videojuego) {
        return res.status(404).json(
            { error: 'juego  no encontrado' }
        );
    }
    res.json(videojuegos);
});

module.exports = router;