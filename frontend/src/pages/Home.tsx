import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

type Product = {
  _id: string;
  name: string;
  price: number;
  image?: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    API.get('/products').then(res => setProducts(res.data)).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: 12, width: 200 }}>
            <Link to={`/product/${p._id}`}>
              <img src={p.image || '/vite.svg'} alt={p.name} style={{ width: '100%', height: 120, objectFit: 'cover' }} />
              <h4>{p.name}</h4>
            </Link>
            <div>₹{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
