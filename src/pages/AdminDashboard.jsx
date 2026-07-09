import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { Search, RotateCcw, Edit, Trash2, Plus, ArrowLeft, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Filters
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5; // Matching original Web Forms configuration
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFilters();
    fetchProducts();
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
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
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await api.getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError("Error al obtener la lista de productos.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`¿Está seguro de que desea eliminar el producto "${name}"?`)) {
      try {
        await api.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        alert(err.message || "Error al eliminar el producto.");
      }
    }
  };

  const handleCleanFilters = () => {
    setSearch('');
    setSelectedBrand('');
    setSelectedCategory('');
  };

  // Local filtering matching original page behavior
  const filteredProducts = products.filter(prod => {
    const matchesSearch = !search || prod.name?.toUpperCase().includes(search.toUpperCase());
    const matchesBrand = !selectedBrand || prod.brand?.id === parseInt(selectedBrand);
    const matchesCategory = !selectedCategory || prod.category?.id === parseInt(selectedCategory);
    return matchesSearch && matchesBrand && matchesCategory;
  });

  // Pagination indexing
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize);

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Listado de Artículos 💻</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Panel de administración y control de stock</p>
        </div>
        <button onClick={() => navigate('/admin/edit')} className="btn btn-accent">
          <Plus size={18} />
          <span>Agregar Artículo</span>
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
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
          <h3>Cargando panel...</h3>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>Imagen</th>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Marca</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th style={{ width: '120px', textAlign: 'center' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                      No se encontraron artículos.
                    </td>
                  </tr>
                ) : (
                  paginatedProducts.map(prod => (
                    <tr key={prod.id}>
                      <td>
                        <img
                          src={prod.imageUrl || 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg'}
                          alt={prod.name}
                          width="48"
                          height="48"
                          style={{ objectFit: 'contain' }}
                          onError={(e) => {
                            e.target.src = 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg';
                          }}
                        />
                      </td>
                      <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{prod.code || 'N/A'}</td>
                      <td style={{ fontWeight: 600 }}>{prod.name}</td>
                      <td>{prod.brand?.description || '—'}</td>
                      <td>{prod.category?.description || '—'}</td>
                      <td style={{ fontWeight: 700 }}>$ {prod.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</td>
                      <td>
                        <div className="admin-actions" style={{ justifyContent: 'center' }}>
                          <button
                            onClick={() => navigate(`/admin/edit/${prod.id}`)}
                            className="btn-icon"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(prod.id, prod.name)}
                            className="btn-icon delete"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ArrowLeft size={16} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                className="page-btn"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
