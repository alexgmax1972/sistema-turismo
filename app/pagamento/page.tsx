"use client";

import Link from "next/link";

export default function PagamentoConfirmado() {
  return (
    <div className="container mt-5 text-center">
      <div className="card shadow p-5">
        
        <h2 className="text-success mb-4">
          ?? Pagamento Confirmado!
        </h2>

        <p>
          Seu pacote foi reservado com sucesso. 
          Obrigado pela preferência!
        </p>

        <Link
          href="/"
          className="btn btn-primary mt-3"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}