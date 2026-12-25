# Brazolim Business OS

Painel de gestão empresarial de código aberto, desenvolvido pela Brazolim Solutions para micro e pequenas empresas. Esta é uma primeira versão (MVP), voltada à organização financeira básica.

[English](README.md) · [Licença MIT](LICENSE) · Versão 0.1.0

## Funcionalidades

- Visão geral de receitas, despesas, saldo e vendas recebidas.
- Gráfico de fluxo de caixa dos últimos seis meses.
- Registro, edição, exclusão e filtros de movimentações.
- Vendas recebidas integradas ao fluxo de caixa, sem duplicação de receitas.
- Cadastro de clientes e fornecedores.
- Exportação CSV de movimentações e contatos.
- Backup completo e restauração em JSON.
- Interface responsiva em português e inglês, valores em BRL ou USD.
- Demonstração opcional com dados fictícios.

Os registros ficam no armazenamento local do navegador. Esta versão não é um sistema contábil, fiscal, de estoque ou de cobrança. A escolha da moeda modifica a apresentação, sem conversão cambial.

## Como usar

Instale o Python 3 ou utilize qualquer servidor HTTP de arquivos estáticos. Na pasta do projeto:

```sh
python3 -m http.server 8000
```

Abra http://localhost:8000. Clique em **Explorar demonstração** para experimentar com dados fictícios. Não é necessário instalar dependências JavaScript.

## Testes

Com Node.js 20 ou superior:

```sh
npm test
```

## Publicação no GitHub Pages

Crie um repositório público chamado `brazolim-business-os`, envie os arquivos e pastas da raiz do projeto e abra **Settings → Pages**. Escolha **Deploy from a branch → main → / (root)** e salve. Utilize o endereço exibido nas configurações após a publicação.

## Privacidade

Os dados permanecem no navegador utilizado, sem sincronização, contas ou criptografia própria. Evite informações confidenciais em dispositivos compartilhados. Limpar os dados do navegador pode apagar os registros. Exporte backups regularmente e mantenha os arquivos em local seguro.

O projeto ainda não possui métricas verificadas de adoção ou impacto. Os dados da demonstração são fictícios.

## Próximas versões (planejadas)

- Contas a pagar/receber e movimentações recorrentes.
- Estoque e relatórios ampliados.
- Aprimoramentos de acessibilidade e traduções.
- Armazenamento opcional auto-hospedado com autenticação.

Leia [CONTRIBUTING.md](CONTRIBUTING.md) para colaborar e [SECURITY.md](SECURITY.md) para o escopo de segurança.
