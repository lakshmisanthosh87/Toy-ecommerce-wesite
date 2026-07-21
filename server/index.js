const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Seed Products matching the design & screenshot aesthetic
const products = [
  {
    id: 'toy-1',
    name: 'Blockworks Racer',
    price: 42.00,
    category: 'Rolling Wheels',
    age: 'Ages 3+ yrs',
    tag: 'BEST SELLER',
    image: '/images/racer.png',
    description: 'Smooth-rolling handcrafted wooden racer car built with non-toxic water-based paints and solid beechwood.',
    specs: ['100% Solid Beechwood', 'Non-toxic paint', 'Smooth rubber wheels', 'ASTM F963 Certified']
  },
  {
    id: 'toy-2',
    name: 'Herd of Elephants',
    price: 28.00,
    category: 'Learn & Build',
    age: 'Ages 1+ yrs',
    tag: 'NEW',
    image: '/images/elephants.png',
    description: 'Vibrant wooden elephant stacking blocks designed to foster spatial reasoning and hand-eye coordination.',
    specs: ['Set of 5 nesting elephants', 'Organic maple finish', 'Rounded child-safe edges']
  },
  {
    id: 'toy-3',
    name: 'Cuddle Crew Plushies',
    price: 34.00,
    category: 'Plush & Soft',
    age: 'Ages 0+ yrs',
    tag: 'SOFT & SAFE',
    image: '/images/plush.png',
    description: 'Ultra-soft hypoallergenic plush bear stuffed with 100% recycled organic cotton fiber.',
    specs: ['Hypoallergenic fabric', 'Machine washable', 'Stitched safety eyes']
  },
  {
    id: 'toy-4',
    name: 'Cobalt Cruiser',
    price: 39.00,
    category: 'Rolling Wheels',
    age: 'Ages 4+ yrs',
    tag: 'RETRO',
    image: '/images/racer.png',
    description: 'Classic vintage-inspired race car model crafted with durable aluminum trim and solid timber.',
    specs: ['Vintage design', 'Real rubber tires', 'Hand-polished varnish']
  },
  {
    id: 'toy-5',
    name: 'Rainbow Arch Stacker',
    price: 32.00,
    category: 'Wooden Toys',
    age: 'Ages 2+ yrs',
    tag: 'CREATIVE',
    image: '/images/elephants.png',
    description: 'Open-ended rainbow arches for building bridges, tunnels, and imaginative structures.',
    specs: ['7 Arches', 'Linden wood', 'Non-toxic stain']
  },
  {
    id: 'toy-6',
    name: 'Cozy Forest Bear',
    price: 29.00,
    category: 'Plush & Soft',
    age: 'Ages 0+ yrs',
    tag: 'FAVORITE',
    image: '/images/plush.png',
    description: 'Adorable pocket-sized plush bear companion for toddlers and bedtime stories.',
    specs: ['Super soft fleece', 'Embroidered details', '10" tall']
  }
];

const categories = [
  { id: 'wooden', title: 'Wooden Toys', count: 48, color: '#FFCC00' },
  { id: 'plush', title: 'Plush & Soft', count: 32, color: '#FF3B30' },
  { id: 'wheels', title: 'Rolling Wheels', count: 24, color: '#0A84FF' },
  { id: 'learn', title: 'Learn & Build', count: 56, color: '#30D158' }
];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Bloom&Blocks Toy Ecommerce API Running' });
});

app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  let result = products;

  if (category && category !== 'All') {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.post('/api/orders', (req, res) => {
  const { items, total } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const order = {
    orderId: 'BB-' + Math.floor(100000 + Math.random() * 900000),
    items,
    total,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  res.status(201).json({ message: 'Order placed successfully', order });
});

app.listen(PORT, () => {
  console.log(`Bloom&Blocks Server running on http://localhost:${PORT}`);
});
