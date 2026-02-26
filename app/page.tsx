"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          
          <Link href="/" className="navbar-brand fw-bold">
            AGM//SOFTWARE
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link
                  href="/pacote/nacional"
                  className="nav-link text-white"
                >
                  🇧🇷 Nacional
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/pacote/internacional"
                  className="nav-link text-white"
                >
                  🌎 Internacional
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      {/* CONTEÚDO */}
      <div className="container py-5 text-center flex-grow-1">
        <h1 className="mb-4">
          Bem-vindo ao Turismo AGM
        </h1>

        <p>
          Escolha seu pacote e faça a simulação do valor!
        </p>

        <div className="mt-4">

          <Link
            href="/pacote/nacional"
            className="btn btn-primary btn-lg me-2"
          >
            🇧🇷 Pacote Nacional
          </Link>

          <Link
            href="/pacote/internacional"
            className="btn btn-success btn-lg"
          >
            🌎 Pacote Internacional
          </Link>

        </div>
      </div>

      {/* RODAPÉ */}
      <footer className="bg-primary text-white text-center py-3 mt-auto">
        © 2026 AGMSOFTWARE
      </footer>
    </div>
  );
}
