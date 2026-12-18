# Rick and Morty Dashboard

Aplicação frontend para explorar personagens e episódios da série **Rick and Morty**, consultando os dados em tempo de execução pela API pública oficial.

## Identificação do aluno

- **Nome completo:** [PREENCHA SEU NOME COMPLETO]
- **Matrícula:** [PREENCHA SUA MATRÍCULA]

> Antes de entregar a atividade, substitua os dois campos acima pelos seus dados acadêmicos.

## Funcionalidades

### Personagens

- Listagem de personagens obtidos diretamente da API.
- Exibição de imagem, nome, status, espécie, gênero, origem e localização atual.
- Busca por nome.
- Filtros por status, espécie e gênero.
- Paginação baseada nos metadados retornados pela API.

### Episódios

- Listagem de episódios obtidos diretamente da API.
- Exibição de nome, código do episódio, temporada, número do episódio e data de exibição.
- Busca por nome e filtro pelo código do episódio (por exemplo, `S01E01`).
- Paginação baseada nos metadados retornados pela API.

### Experiência e tratamento de estados

- Navegação entre as telas de personagens e episódios.
- Layout responsivo para desktop, tablet e celular.
- Indicadores de carregamento (skeleton), estado sem resultados e mensagem de erro com opção para tentar novamente.
- Requisições canceladas ao trocar filtros ou desmontar a tela, evitando atualizações de estado de chamadas antigas.

## Tecnologias

- React 19
- JavaScript (ES Modules)
- Vite 6
- CSS3
- Lucide React (ícones)
- Fetch API (requisições HTTP)

O comando `npm install` gera o `package-lock.json` com as versões exatas resolvidas para a instalação.

## Requisitos de ambiente

- Node.js 20.19+ ou 22.12+ (recomendado: Node.js 22 LTS).
- npm 10 ou superior.
- Git, caso o projeto seja obtido por clone.
- Navegador moderno.
- Conexão com a internet para consultar a Rick and Morty API e carregar as imagens dos personagens.

O projeto não possui backend próprio e não exige arquivo `.env`.

## Como obter o projeto

Clone o repositório público:

```bash
git clone https://github.com/Danilloschwager/dashboardRickAndMorty.git
cd dashboardRickAndMorty
```

Ou extraia o arquivo ZIP recebido e abra a pasta `dashboardRickAndMorty` no terminal.

## Instalação das dependências

Na raiz do projeto, execute:

```bash
npm install
```

## Execução em desenvolvimento

Execute:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local. Por padrão, a aplicação fica disponível em:

```text
http://localhost:5173/
```

Para encerrar o servidor, pressione `Control + C` no terminal.

## Gerar e testar a versão de produção

Para gerar os arquivos otimizados:

```bash
npm run build
```

Para visualizar localmente a versão gerada:

```bash
npm run preview
```

O endereço de preview será informado pelo Vite no terminal.

## API utilizada

A aplicação consulta os dados diretamente da **Rick and Morty API**:

- Documentação oficial: https://rickandmortyapi.com/documentation
- Endpoint de personagens: https://rickandmortyapi.com/api/character
- Endpoint de episódios: https://rickandmortyapi.com/api/episode

As consultas são realizadas pelo frontend via HTTP e as respostas são processadas em JSON. A paginação e os filtros utilizam os parâmetros suportados pela API. Não são utilizados dados locais fixos como substitutos das respostas da API.

**Acesso à internet é obrigatório** para carregar os dados e as imagens dos personagens. Sem conexão, a aplicação apresenta uma mensagem de erro e permite tentar novamente.

## Estrutura de pastas

```text
dashboardRickAndMorty/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CharacterCard.jsx
│   │   ├── EpisodeCard.jsx
│   │   ├── FeedbackStates.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Pagination.jsx
│   │   └── Sidebar.jsx
│   ├── hooks/
│   │   ├── useCharacters.js
│   │   └── useEpisodes.js
│   ├── pages/
│   │   ├── CharactersPage.jsx
│   │   └── EpisodesPage.jsx
│   ├── services/
│   │   └── rickAndMortyApi.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
└── vite.config.js
```

## Licença

Este projeto está disponibilizado sob a licença MIT. Consulte o arquivo `LICENSE`.
