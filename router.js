import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.send('response from router / ');
})

router.get('/about', (req, res) => {
    res.send('this is router /about')
})


module.exports = router;

//This code defines a simple Express router with two Routes: the root route and an about route.