import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/Usefetch';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch('/db.json');
    const { theme } = useTheme();

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const product = data.products.find((item) => item.id === Number(id));

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div>
      <h1 style={{ color: theme.heading }}>{product.title}</h1>

      <img
        src={product.image}
        alt={product.title}
        width="200"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = '/images/WompWomp.jpg';
        }}
      />

      <p>{product.description}</p>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>

      <Button onClick={() => navigate('/products')}>Back</Button>
    </div>
  );
}