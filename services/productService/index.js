const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3002;

const products = [
    { id: 101, name: 'Laptop', price: 999, category: 'Electronics', stock: 50 },
    { id: 102, name: 'Phone', price: 499, category: 'Electronics', stock: 100 },
    { id: 103, name: 'Shoes', price: 89, category: 'Fashion', stock: 200 }
];

app.use((req, res, next) => {
    console.log(`[Product Service] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => res.send('Product Service is up!'));

app.get('/list', (req, res) => res.json(products));

app.get('/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
});

app.post('/', (req, res) => {
    const newProduct = { id: products.length + 101, ...req.body };
    products.push(newProduct);
    res.status(201).json({ message: 'Product created', product: newProduct });
});

app.put('/:id', (req, res) => res.json({ message: `Product ${req.params.id} updated`, data: req.body }));

app.delete('/:id', (req, res) => res.json({ message: `Product ${req.params.id} deleted` }));

app.get('/categories', (req, res) => res.json(['Electronics', 'Fashion', 'Home']));

app.get('/categories/:id', (req, res) => res.json({ category: req.params.id, products: products.filter(p => p.category === req.params.id) }));

app.get('/search', (req, res) => {
    const q = req.query.q;
    const results = products.filter(p => p.name.toLowerCase().includes(q?.toLowerCase()));
    res.json(results);
});

app.get('/:id/reviews', (req, res) => res.json([{ user: 'Alice', rating: 5, comment: 'Great!' }]));

app.post('/:id/reviews', (req, res) => res.json({ message: 'Review added' }));

app.get('/top-rated', (req, res) => res.json(products.slice(0, 1)));

app.get('/inventory/:id', (req, res) => res.json({ stock: 50 }));

app.put('/inventory/:id', (req, res) => res.json({ message: 'Stock updated', stock: req.body.stock }));

app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));
