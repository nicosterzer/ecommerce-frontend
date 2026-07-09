import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { Search, RotateCcw, Eye } from 'lucide-react';

export default function HomeCatalog() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Filter states
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFilters();
    fetchProducts();
  }, []);

  // Fetch items whenever filter dropdowns change
  useEffect(() => {
    fetchProducts();
  }, [selectedBrand, selectedCategory]);

  const fetchFilters = async () => {
    try {
      const [brandsData, categoriesData] = await Promise.all([
        api.getBrands(),
        api.getCategories()
      ]);
      setBrands(brandsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error("Error al cargar filtros:", err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await api.getProducts({
        search: search.trim() || undefined,
        brandId: selectedBrand || undefined,
        categoryId: selectedCategory || undefined
      });
      setProducts(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los productos. Asegúrese de que el backend esté ejecutándose.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchProducts();
    }
  };

  const handleCleanFilters = () => {
    setSearch('');
    setSelectedBrand('');
    setSelectedCategory('');
    setLoading(true);
    api.getProducts().then(data => {
      setProducts(data);
      setError(null);
    }).catch(err => {
      setError("Error al recargar.");
    }).finally(() => {
      setLoading(false);
    });
  };

  return (
    <div>
      <div className="catalog-header">
        <h1>Bienvenido a Maxi Market 🏪</h1>
        <p>Explora nuestro catálogo exclusivo de productos premium</p>
      </div>

      <div className="filter-bar">
        <div className="search-input-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre (presione Enter)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        <div className="filter-select-container">
          <select
            className="form-control"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            <option value="">Todas las Marcas</option>
            {brands.map(b => (
              <option key={b.id} value={b.id}>{b.description}</option>
            ))}
          </select>
        </div>

        <div className="filter-select-container">
          <select
            className="form-control"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Todas las Categorías</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.description}</option>
            ))}
          </select>
        </div>

        <button onClick={handleCleanFilters} className="btn btn-secondary">
          <RotateCcw size={16} />
          <span>Limpiar</span>
        </button>
      </div>

      {error && (
        <div className="error-banner">
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          <h3>Cargando catálogo...</h3>
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }} className="glass-card">
          <h3>No se encontraron productos</h3>
          <p>Prueba ajustando los filtros de búsqueda</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(prod => (
            <div key={prod.id} className="product-card">
              <div className="product-image-container">
                <img
                  src={prod.imageUrl || 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg'}
                  alt={prod.name}
                  className="product-image"
                  onError={(e) => {
                    e.target.src = 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg';
                  }}
                />
                <span className="product-badge">{prod.category?.description || 'General'}</span>
              </div>
              
              <div className="product-info">
                <span className="product-brand">{prod.brand?.description || 'Genérico'}</span>
                <h3 className="product-name">{prod.name}</h3>
                <p className="product-description">{prod.description || 'Sin descripción disponible.'}</p>
                
                <div className="product-footer">
                  <span className="product-price">$ {prod.price.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <button 
                    onClick={() => navigate(`/product/${prod.id}`)}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  >
                    <Eye size={15} />
                    <span>Detalle</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
