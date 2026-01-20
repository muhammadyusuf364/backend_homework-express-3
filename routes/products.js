const express = require('express');
const router = express.Router();

let products = [
    { id: 1, title: "Mouse", price: 100 },
    { id: 2, title: "Keyboard", price: 200 }
];

router.get('/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Mahsulot topilmadi');
    res.json(product);
});

router.post('/', (req, res) => {
    const { title, price } = req.body;
    if (!title || !price) return res.status(400).send('Xato: title va price kiritilmadi');
    
    const newProduct = { id: products.length + 1, title, price };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

router.put('/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Mahsulot topilmadi');

    const { title, price } = req.body;
    product.title = title;
    product.price = price;
    res.json(product);
});

router.delete('/:id', (req, res) => {
    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.send("Mahsulot o'chirilgan");
});

router.get('/error', (req, res, next) => {
    next(new Error("Ataylab chiqarilgan xato"));
});

module.exports = router;