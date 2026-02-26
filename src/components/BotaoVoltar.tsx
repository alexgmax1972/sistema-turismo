"use client";

import Link from "next/link";
import styles from "./BotaoVoltar.module.css";

export default function BotaoVoltar() {
  return (
    <Link href="/" className={styles.botao}>
      ← Voltar para Início
    </Link>
  );
}
