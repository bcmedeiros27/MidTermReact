import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useFetch from '../hooks/Usefetch';
import Spinner from '../components/Spinner';

export default function ProductsPage() {
  const { data, loading, error } = useFetch('/db.json');
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setShowLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (loading || showLoading) {
    return <Spinner />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Products</h1>

      {data.products.map((product) => (
        <div key={product.id}>
          <Link to={`/products/${product.id}`}>
            <img
              src={product.image}
              alt={product.title}
              width="100"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/WompWomp.jpg';
              }}
            />
            <p>{product.title}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}