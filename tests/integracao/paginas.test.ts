import { expect, test } from "vitest";

test('a home retorna 200 e mostra "Em construção"', async () => {
  const resposta = await fetch(`${process.env.URL_TESTE}/`);
  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toMatch(/<h1[^>]*>Em construção/);
});

test("um endereço inexistente retorna 404", async () => {
  const resposta = await fetch(
    `${process.env.URL_TESTE}/endereco-que-nao-existe`,
  );
  expect(resposta.status).toBe(404);
});
