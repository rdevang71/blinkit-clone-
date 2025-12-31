import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    API.get(`/products/${id}`).then(res => setProduct(res.data)).catch(console.error);
  }, [id]);

  if (!product) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.name}</h2>
      <img src={product.image || '/vite.svg'} alt={product.name} style={{ width: 300 }} />
      <p>{product.description}</p>
      <div>Price: ₹{product.price}</div>
    </div>
  );
}
