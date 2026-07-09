import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [brandId, setBrandId] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(isEditMode);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMetadata();
  }, []);

  const fetchMetadata = async () => {
    try {
      const [brandsData, categoriesData] = await Promise.all([
        api.getBrands(),
        api.getCategories()
      ]);
      setBrands(brandsData);
      setCategories(categoriesData);
      
      if (isEditMode) {
        loadProduct();
      }
    } catch (err) {
      setError("Error al cargar la configuración de marcas y categorías.");
    }
  };

  const loadProduct = async () => {
    try {
      const prod = await api.getProduct(id);
      setCode(prod.code || '');
      setName(prod.name || '');
      setDescription(prod.description || '');
      setPrice(prod.price?.toString() || '');
      setImageUrl(prod.imageUrl || '');
      setBrandId(prod.brandId?.toString() || '');
      setCategoryId(prod.categoryId?.toString() || '');
    } catch (err) {
      setError("No se pudo cargar el producto para editar.");
      console.error(err);
    } finally {
      setFetchingData(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code || !name || !price || !brandId || !categoryId) {
      setError("Por favor, complete todos los campos obligatorios.");
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError("El precio debe ser un número positivo.");
      return;
    }

    setLoading(true);
    setError('');

    const payload = {
      code,
      name,
      description,
      price: priceNum,
      imageUrl: imageUrl || null,
      brandId: parseInt(brandId),
      categoryId: parseInt(categoryId)
    };

    try {
      if (isEditMode) {
        await api.updateProduct(parseInt(id), payload);
      } else {
        await api.createProduct(payload);
      }
      navigate('/admin');
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar el producto.");
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
        <h3>Cargando datos del producto...</h3>
      </div>
    );
  }

  return (
    <div>
      <button 
        onClick={() => navigate('/admin')} 
        className="btn btn-secondary" 
        style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={16} />
        <span>Volver al Listado</span>
      </button>

      <div className="glass-card">
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: 800 }}>
          {isEditMode ? "Modificar Artículo ✍️" : "Agregar Artículo ➕"}
        </h2>

        {error && (
          <div className="error-banner">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-preview-grid">
          {/* Form Fields */}
          <div>
            <div className="form-group">
              <label className="form-label" htmlFor="code">Código *</label>
              <input
                type="text"
                id="code"
                className="form-control"
                placeholder="Ej. S01"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="name">Nombre *</label>
              <input
                type="text"
                id="name"
                className="form-control"
                placeholder="Nombre del producto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Descripción</label>
              <textarea
                id="description"
                className="form-control"
                placeholder="Descripción del producto..."
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="price">Precio *</label>
              <input
                type="number"
                step="0.01"
                id="price"
                className="form-control"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="image">URL de la Imagen</label>
              <input
                type="url"
                id="image"
                className="form-control"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="brand">Marca *</label>
              <select
                id="brand"
                className="form-control"
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                required
              >
                <option value="">Seleccione una marca</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.description}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">Categoría *</label>
              <select
                id="category"
                className="form-control"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Seleccione una categoría</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.description}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                <Save size={18} />
                <span>{isEditMode ? "Guardar Cambios" : "Agregar Artículo"}</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/admin')}
                disabled={loading}
              >
                <span>Cancelar</span>
              </button>
            </div>
          </div>

          {/* Live Preview Box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <span className="form-label" style={{ textAlign: 'center' }}>Previsualización de Imagen</span>
            <div className="preview-box">
              {imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt="Previsualización" 
                  style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain', borderRadius: 'var(--radius-sm)' }}
                  onError={(e) => {
                    e.target.src = 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg';
                  }}
                />
              ) : (
                <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <img 
                    src="https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg" 
                    alt="Placeholder"
                    style={{ maxWidth: '100%', maxHeight: '200px', opacity: 0.3 }}
                  />
                  <span>No se ha cargado una imagen. Se utilizará una imagen por defecto.</span>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
