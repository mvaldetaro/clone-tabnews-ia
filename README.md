# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Verificações antes do commit

Use Node.js >= 22.22.1 (requisito do lint-staged 17.7.1). Ao executar
`npm ci`, o script `prepare` ativa o Husky automaticamente.

O hook de pre-commit executa o lint-staged somente nos arquivos staged:

- JavaScript e TypeScript: `eslint --fix`, seguido de `prettier --write`.
- Demais arquivos: `prettier --write --ignore-unknown`, respeitando o
  `.prettierignore` e ignorando formatos sem suporte.

As correções entram no próprio commit. Erros que não puderem ser corrigidos
automaticamente bloqueiam o commit; corrija os arquivos, execute `git add`
novamente e tente fazer o commit. Alterações fora do stage são preservadas.

Para verificar o projeto inteiro, use `npm run lint` e `npm run format:check`.

Configuração baseada na documentação oficial de
[Husky 9.1.7](https://github.com/typicode/husky/blob/v9.1.7/docs/get-started.md),
[lint-staged 17.7.1](https://github.com/lint-staged/lint-staged/blob/v17.7.1/README.md),
[ESLint 9](https://eslint.org/docs/v9.x/use/command-line-interface) e
[Prettier 3.10.3](https://github.com/prettier/prettier/blob/3.10.3/docs/cli.md).

## Testes de integração

Execute `npm test` para gerar o build de produção e executar o Vitest.
Os testes iniciam um servidor em uma porta livre, verificam que a home
retorna HTTP 200 e contém o título "Em construção", e que uma rota
inexistente retorna HTTP 404. O servidor é encerrado ao final, inclusive
quando os testes falham.
