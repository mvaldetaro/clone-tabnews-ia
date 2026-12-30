import { spawn } from "node:child_process";
import { setTimeout } from "node:timers/promises";

export default async function prepararServidor() {
  // A porta zero permite ao sistema escolher uma porta livre.
  const servidor = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      "0",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  let saida = "";
  servidor.stdout.on("data", (dados) => {
    saida += dados.toString();
  });
  servidor.stderr.on("data", (dados) => {
    saida += dados.toString();
  });

  async function encerrar() {
    if (servidor.exitCode !== null || servidor.signalCode !== null) return;
    const terminou = new Promise<void>((resolve) =>
      servidor.once("exit", () => resolve()),
    );
    servidor.kill("SIGTERM");
    const limite = globalThis.setTimeout(() => servidor.kill("SIGKILL"), 5000);
    try {
      await terminou;
    } finally {
      clearTimeout(limite);
    }
  }

  try {
    const inicio = Date.now();
    while (Date.now() - inicio < 30_000) {
      if (servidor.exitCode !== null) throw new Error(saida);
      const endereco = saida.match(/http:\/\/127\.0\.0\.1:(\d+)/)?.[0];
      if (endereco) {
        try {
          await fetch(`${endereco}/rota-de-prontidao-inexistente`, {
            signal: AbortSignal.timeout(1000),
          });
          process.env.URL_TESTE = endereco;
          return encerrar;
        } catch {
          /* Aguarda o servidor aceitar conexões. */
        }
      }
      await setTimeout(100);
    }
    throw new Error(`O servidor não iniciou em 30 segundos.\n${saida}`);
  } catch (erro) {
    await encerrar();
    throw erro;
  }
}
