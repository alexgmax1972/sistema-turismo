"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PacoteInternacional() {
  const router = useRouter();

  const [cliente, setCliente] = useState("");
  const [destino, setDestino] = useState("");
  const [dias, setDias] = useState(1);
  const [cotacao, setCotacao] = useState(5);

  const calcular = (e: React.FormEvent) => {
    e.preventDefault();

    router.push(
      `/pacote/internacional/resultado?cliente=${cliente}&destino=${destino}&dias=${dias}&cotacao=${cotacao}`
    );
  };

  return (
    <div className="container mt-5 col-md-6 bg-white p-4 rounded shadow">

      <h2 className="text-center text-success mb-4">
        🌎 Pacote Internacional
      </h2>

      <form onSubmit={calcular}>

        {/* CLIENTE */}
        <div className="mb-3">
          <label htmlFor="cliente" className="form-label">
            Nome do Cliente:
          </label>

          <input
            id="cliente"
            type="text"
            className="form-control"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            placeholder="Digite o nome do cliente"
            required
          />
        </div>

        {/* DESTINO */}
        <div className="mb-3">
          <label htmlFor="destino" className="form-label">
            Destino:
          </label>

          <input
            id="destino"
            type="text"
            className="form-control"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            placeholder="Digite o destino"
            required
          />
        </div>

        {/* DIAS */}
        <div className="mb-3">
          <label htmlFor="dias" className="form-label">
            Quantidade de dias:
          </label>

          <input
            id="dias"
            type="number"
            className="form-control"
            value={dias}
            min={1}
            onChange={(e) => setDias(Number(e.target.value))}
            required
          />
        </div>

        {/* COTAÇÃO */}
        <div className="mb-3">
          <label htmlFor="cotacao" className="form-label">
            Cotação do dólar (R$):
          </label>

          <input
            id="cotacao"
            type="number"
            className="form-control"
            value={cotacao}
            min={1}
            step="0.01"
            onChange={(e) => setCotacao(Number(e.target.value))}
            required
          />
        </div>

        <button className="btn btn-success w-100 mb-3">
          Ver Resultado
        </button>

      </form>

      <Link href="/" className="btn btn-outline-secondary w-100">
        ⬅ Voltar ao Início
      </Link>

    </div>
  );
}
