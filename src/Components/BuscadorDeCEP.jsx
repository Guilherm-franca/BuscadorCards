import React, { useState } from "react";
import "./BuscadorDeCEP.css";

const BuscadorDeCEP = () => {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isCepValido = (cep) => /^\d{8}$/.test(cep);

  const buscarCep = async () => {
    setError(null);
    setEndereco(null);

    if (!isCepValido(cep)) {
      setError("Por favor, digite um CEP válido com 8 números.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        setError("CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(data);
      }
    } catch {
      setError("Erro ao buscar o CEP. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const limpar = () => {
    setCep("");
    setEndereco(null);
    setError(null);
  };

  const handleChange = (e) => {
    const valor = e.target.value;
    if (/^\d*$/.test(valor)) {
      setCep(valor);
    }
  };

  return (
    <div className="buscador-container">
      <h2>Buscador de CEP</h2>
      <input
        type="text"
        placeholder="Digite o CEP (somente números)"
        value={cep}
        onChange={handleChange}
        maxLength={8}
      />
      <div className="botoes">
        <button onClick={buscarCep}>Buscar</button>
        <button onClick={limpar} className="limpar">
          Limpar
        </button>
      </div>

      {loading && <p>Carregando...</p>}

      {error && <p className="erro">{error}</p>}

      {endereco && (
        <div className="resultado">
          <p><strong>CEP:</strong> {endereco.cep}</p>
          <p><strong>Logradouro:</strong> {endereco.logradouro}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>Estado:</strong> {endereco.uf}</p>
        </div>
      )}
    </div>
  );
};

export default BuscadorDeCEP;
