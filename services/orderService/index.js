const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3003;

const orders = [
    { id: 501, userId: 1, total: 999, status: 'shipped' },
    { id: 502, userId: 2, total: 499, status: 'processing' }
];

app.use((req, res, next) => {
    console.log(`[Order Service] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => res.send('Order Service is up!'));

app.get('/history', (req, res) => {
    // Expecting x-user-id from Gateway
    const userId = req.headers['x-user-id'];
    if (!userId) return res.json(orders); // Admin view or demo
    res.json(orders.filter(o => o.userId == userId));
});

app.get('/:id', (req, res) => {
    const order = orders.find(o => o.id == req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
});

app.post('/', (req, res) => {
    const newOrder = { id: 500 + orders.length + 1, status: 'pending', ...req.body };
    orders.push(newOrder);
    res.status(201).json({ message: 'Order created', order: newOrder });
});

app.put('/:id/status', (req, res) => res.json({ message: 'Status updated', newStatus: req.body.status }));

app.post('/:id/cancel', (req, res) => res.json({ message: 'Order cancelled' }));

app.get('/returns', (req, res) => res.json([{ orderId: 501, reason: 'damaged' }]));

app.post('/returns', (req, res) => res.json({ message: 'Return requested' }));

app.get('/invoices/:id', (req, res) => res.json({ invoiceId: 'INV-' + req.params.id, amount: 999 }));

app.get('/analytics/sales', (req, res) => res.json({ totalSales: 10000, today: 500 }));

app.get('/analytics/users', (req, res) => res.json({ activeUsers: 50, newUsers: 10 }));

app.post('/cart/checkout', (req, res) => res.json({ message: 'Cart checked out', orderId: 503 }));

app.get('/track/:id', (req, res) => res.json({ trackingNumber: 'TRK123456', status: 'In Transit' }));

app.listen(PORT, () => console.log(`Order Service running on port ${PORT}`));
