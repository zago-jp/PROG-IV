# API Pessoa

Exercício de NestJS sobre rotas e injeção de dependência. Os métodos retornam
mensagens demonstrativas e a aplicação não persiste pessoas.

Para executar na pasta deste projeto:

```bash
npm ci
npm run start
```

| Método | Caminho |
| --- | --- |
| GET | /pessoa |
| POST | /pessoa |
| GET | /pessoa/:id |
| PATCH | /pessoa/:id |
| DELETE | /pessoa/:id |

A API usa a porta 3000. Execute `npm test -- --runInBand` para os testes de
unidade e `npm run test:e2e -- --runInBand` para o teste HTTP do projeto.
O [Hunter Wiki mantido separadamente](https://github.com/zago-jp/hunter-wiki)
recebe as correções da aplicação e seus próprios testes.
