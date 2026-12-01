# Programação IV

Atividades da disciplina de Programação IV da UFMT, com exercícios de front-end, NestJS e SQL.

| Entrega | Conteúdo |
| --- | --- |
| [API Pessoa](Aula_6_7/projeto-pessoa/) | Rotas HTTP com NestJS e TypeScript |
| [Hunter Wiki](trabalho_1/hunter-wiki/) | Entrega da disciplina. A [versão com API e testes](https://github.com/zago-jp/hunter-wiki) está em um repositório próprio |
| [Aula 8](Aula_8/) | Atividade de banco de dados e script SQL |
| [Aula 2](Aula_2/), [Aula 4](Aula_4/) e [Aula 5](Aula_5/) | Exercícios de front-end |
| [Material das aulas](PDF%20-%20Aula/) | PDFs de apoio |

## Executar a API Pessoa

Com Node.js 20 ou superior, execute a partir da raiz:

```bash
cd Aula_6_7/projeto-pessoa
npm ci
npm run start:dev
```

Abra [localhost:3000/pessoa](http://localhost:3000/pessoa) para conferir a rota de listagem.

| Método | Rota |
| --- | --- |
| GET, POST | `/pessoa` |
| GET, PATCH, DELETE | `/pessoa/:id` |

O serviço usa respostas de exemplo para demonstrar o mapeamento de rotas. O [script SQL da Aula 8](Aula_8/Pessoa_DataBase.sql) é uma atividade separada.

## Testes da API Pessoa

Na pasta `Aula_6_7/projeto-pessoa`, depois de `npm ci`, use `npm test -- --runInBand` para os testes unitários ou `npm run test:e2e -- --runInBand` para o [teste HTTP da rota raiz](Aula_6_7/projeto-pessoa/test/app.e2e-spec.ts). Os testes de [PessoaController](Aula_6_7/projeto-pessoa/src/pessoa/pessoa.controller.spec.ts) e [PessoaService](Aula_6_7/projeto-pessoa/src/pessoa/pessoa.service.spec.ts) verificam se o Nest consegue instanciar esses componentes.
