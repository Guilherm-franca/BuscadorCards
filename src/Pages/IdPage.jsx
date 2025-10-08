  import React, { useEffect } from 'react';
  import { useParams, useNavigate } from 'react-router-dom';

  const IdPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
      const idNumber = parseInt(id, 10);
      if (idNumber > 100) {
        navigate('/');
      }
    }, [id, navigate]);

    return (
      <div>
        <h1>ID da URL: {id}</h1>
        <p>Este é o ID extraído da rota /:id.</p>
      </div>
    );
  };

  export default IdPage;
  