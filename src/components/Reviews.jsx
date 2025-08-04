import React, { useState } from 'react'

function Reviews({ user }) {
  const [reviews, setReviews] = useState([
    { user: 'María G.', rating: 5, comment: '¡Excelente calidad! Los toppings están súper frescos.' },
    { user: 'Juan P.', rating: 4, comment: 'Muy rico, la entrega fue rápida. Recomendado.' },
    { user: 'Ana L.', rating: 5, comment: 'Me encanta poder personalizar todo. El yogurt griego es mi favorito.' },
    { user: 'Carlos M.', rating: 4, comment: 'Buen precio y excelente sabor. Volveré a pedir.' }
  ])

  const [newComment, setNewComment] = useState('')
  const [newRating, setNewRating] = useState(5)

  const handleSubmit = () => {
    if (!newComment.trim()) {
      alert('Por favor escribe un comentario')
      return
    }

    const newReview = {
      user: user?.name || 'Anónimo',
      rating: parseInt(newRating),
      comment: newComment
    }

    setReviews([newReview, ...reviews])
    setNewComment('')
    alert('¡Gracias por tu comentario!')
  }

  return (
    <div id="reviews" className="page active">
      <h3>⭐ Comentarios de Clientes</h3>

      {reviews.map((review, i) => (
        <div key={i} style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '1rem',
          margin: '0.5rem 0',
          borderRadius: '10px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>{review.user}</strong>
            <span>{'⭐'.repeat(review.rating)}</span>
          </div>
          <p style={{ marginTop: '0.5rem', color: '#666' }}>{review.comment}</p>
        </div>
      ))}

      {user && (
        <div style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '15px' }}>
          <h4>Deja tu comentario</h4>
          <div style={{ margin: '1rem 0' }}>
            <label>Calificación:</label>
            <select value={newRating} onChange={(e) => setNewRating(e.target.value)} style={{ marginLeft: 10, padding: '0.5rem' }}>
              <option value="5">⭐⭐⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="2">⭐⭐</option>
              <option value="1">⭐</option>
            </select>
          </div>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escribe tu comentario..."
            style={{
              width: '100%',
              padding: '0.8rem',
              borderRadius: '10px',
              border: '2px solid #e0e0e0',
              minHeight: '80px'
            }}
          />
          <button className="btn btn-primary" onClick={handleSubmit} style={{ marginTop: '1rem' }}>
            Enviar Comentario
          </button>
        </div>
      )}
    </div>
  )
}

export default Reviews
