"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PacoteNacional() {
  const router = useRouter();

  const [cliente, setCliente] = useState("");
  const [destino, setDestino] = useState("");
  const [dias, setDias] = useState(1);

  const calcular = (e: React.FormEvent) => {
    e.preventDefault();

    router.push(
      `/pacote/nacional/resultado?cliente=${cliente}&destino=${destino}&dias=${dias}`
    );
  };

  return (
    <div className="container mt-5 col-md-6 bg-white p-4 rounded shadow">

      <h2 className="text-center text-primary mb-4">
        🇧🇷 Pacote Nacional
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
            placeholder="Digite o nome"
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

        <button className="btn btn-primary w-100 mb-3">
          Ver Resultado
        </button>

      </form>

      <Link href="/" className="btn btn-outline-secondary w-100">
        ⬅ Voltar ao Início
      </Link>

    </div>
  );
}
