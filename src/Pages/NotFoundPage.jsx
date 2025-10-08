  import React from 'react';
  import { Link } from 'react-router-dom';

  const NotFoundPage = () => {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h1>404 - Página Não Encontrada</h1>
        <p>Desculpe, a rota que você tentou acessar não existe.</p>
        <Link to="/">Voltar para a Home</Link>
      </div>
    );
  };

  export default NotFoundPage;
  