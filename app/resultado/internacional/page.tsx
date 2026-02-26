"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ResultadoInternacional() {
  const params = useSearchParams();

  const cliente = params.get("cliente");
  const destino = params.get("destino");
  const dias = Number(params.get("dias"));
  const cotacao = Number(params.get("cotacao"));

  /* =========================
     CÁLCULO
     (Exemplo: 120 dólares/dia)
  ========================= */
  const valorDiaUSD = 120;
  const totalUSD = dias * valorDiaUSD;
  const totalBRL = totalUSD * cotacao;

  return (
    <div className="container mt-5 col-md-6 bg-white p-4 rounded shadow">
      
      <h2 className="text-center text-success mb-4">
        Resultado ??
      </h2>

      <p><strong>Cliente:</strong> {cliente}</p>
      <p><strong>Destino:</strong> {destino}</p>
      <p><strong>Dias:</strong> {dias}</p>
      <p><strong>Cotação:</strong> R$ {cotacao}</p>

      <hr />

      <h5>Total em Dólar: US$ {totalUSD}</h5>

      <h4 className="text-primary">
        Total em Real: R$ {totalBRL.toFixed(2)}
      </h4>

      <Link
        href="/pacote/internacional"
        className="btn btn-secondary w-100 mt-3"
      >
        ? Voltar
      </Link>
    </div>
  );
}