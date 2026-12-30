import { Suspense } from "react";
import { Confete } from "./confete";

export const dynamic = "force-dynamic";

async function buscarTotalDeConteudos(): Promise<number | null> {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );

    if (!resposta.ok) return null;

    const cabecalho = resposta.headers.get("x-pagination-total-rows");
    if (cabecalho === null || !/^\d+$/.test(cabecalho)) return null;

    const total = Number(cabecalho);
    return Number.isSafeInteger(total) ? total : null;
  } catch {
    return null;
  }
}

export default function Inicio() {
  return (
    <>
      <Confete />
      <main className="pagina-construcao">
        <p className="identidade">
          TabNews <span>/ em desenvolvimento</span>
        </p>
        <h1>
          Página indisponível<span aria-hidden="true">.</span>
        </h1>
        <p className="descricao">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <div className="publicacoes">
          <Suspense
            fallback={<p role="status">Carregando total de conteúdos…</p>}
          >
            <TotalDeConteudos />
          </Suspense>
        </div>
        <a className="link-oficial" href="https://www.tabnews.com.br">
          Acesse o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </main>
    </>
  );
}

async function TotalDeConteudos() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  if (totalDeConteudos === null) {
    return (
      <p className="indisponivel">
        Não foi possível consultar o total de conteúdos agora.
      </p>
    );
  }

  return (
    <p>
      <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong>
      <span>conteúdos publicados no TabNews</span>
    </p>
  );
}
