"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ResultadoNacional() {
  const params = useSearchParams();

  const cliente = params.get("cliente");
  const destino = params.get("destino");
  const dias = Number(params.get("dias"));

  const total = dias * 250;

  return (
    <div className="container mt-5 col-md-6 bg-white p-4 rounded shadow">
      <h2 className="text-success">Resultado</h2>

      <p>Cliente: {cliente}</p>
      <p>Destino: {destino}</p>
      <p>Dias: {dias}</p>

      <h4>Total: R$ {total}</h4>

      <Link
        href="/pacote/nacional"
        className="btn btn-secondary w-100"
      >
        Voltar
      </Link>
    </div>
  );
}
