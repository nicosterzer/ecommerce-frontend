import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { ArrowLeft, Tag, ShieldCheck } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const data = await api.getProduct(id);
      setProduct(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los detalles del producto.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
        <h3>Cargando detalles del producto...</h3>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', maxWidth: '600px', margin: '2rem auto' }}>
        <h2 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>¡Ups! Algo salió mal</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{error || "No pudimos encontrar el producto solicitado."}</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Volver al inicio</span>
        </button>
      </div>
    );
  }

  return (
    <div>
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-secondary" 
        style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={16} />
        <span>Atrás</span>
      </button>

      <div className="glass-card detail-container">
        <div className="detail-image-box">
          <img 
            src={product.imageUrl || 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg'} 
            alt={product.name} 
            className="detail-image"
            onError={(e) => {
              e.target.src = 'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg';
            }}
          />
        </div>

        <div className="detail-content">
          <div className="detail-brand-cat">
            <span className="badge-item brand">{product.brand?.description || 'Marca Genérica'}</span>
            <span className="badge-item">{product.category?.description || 'Producto'}</span>
          </div>

          <h1 className="detail-title">{product.name}</h1>
          
          <div className="detail-price">
            $ {product.price.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>

          <p className="detail-description">
            {product.description || "Este producto de alta gama ha sido seleccionado especialmente por su durabilidad y desempeño bajo estándares de calidad óptimos. Ideal para uso diario."}
          </p>

          <div className="detail-metadata">
            <div className="meta-item">
              <span className="meta-label">Código Único</span>
              <span className="meta-value" style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                {product.code || 'S/C'}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Garantía</span>
              <span className="meta-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <ShieldCheck size={16} className="text-accent" style={{ color: 'var(--accent)' }} /> 
                12 Meses Oficial
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button className="btn btn-primary" style={{ flex: 1 }}>
              <Tag size={18} />
              <span>Comprar ahora</span>
            </button>
            <button onClick={() => navigate('/')} className="btn btn-secondary">
              <span>Seguir mirando</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
