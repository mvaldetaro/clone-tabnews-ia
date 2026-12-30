"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export function Confete() {
  const [dimensoes, definirDimensoes] = useState<{
    largura: number;
    altura: number;
  } | null>(null);
  const [concluido, definirConcluido] = useState(false);

  useEffect(() => {
    const movimentoReduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function atualizarDimensoes() {
      definirDimensoes(
        movimentoReduzido.matches
          ? null
          : { largura: window.innerWidth, altura: window.innerHeight },
      );
    }

    atualizarDimensoes();
    window.addEventListener("resize", atualizarDimensoes);
    movimentoReduzido.addEventListener("change", atualizarDimensoes);

    return () => {
      window.removeEventListener("resize", atualizarDimensoes);
      movimentoReduzido.removeEventListener("change", atualizarDimensoes);
    };
  }, []);

  if (!dimensoes || concluido) return null;

  return (
    <Confetti
      className="confete"
      aria-hidden="true"
      width={dimensoes.largura}
      height={dimensoes.altura}
      numberOfPieces={220}
      recycle={false}
      gravity={0.18}
      tweenDuration={1800}
      onConfettiComplete={() => definirConcluido(true)}
    />
  );
}
