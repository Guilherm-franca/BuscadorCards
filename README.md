Aplicação React com Rotas: ⬤

Descrição ⬤
Esta é uma aplicação React simples que integra dois componentes pré-existentes: BuscadorDeCEP (para buscar endereços via API ViaCEP) e ProfileCard (um cartão de perfil com props). Usamos React Router v6 para criar rotas, incluindo:

Página inicial com o Buscador de CEP.
Página de perfil com o Cartão de perfil.
Rota dinâmica para exibir um ID da URL (com redirecionamento condicional).
Página de erro 404 para rotas inválidas.
O Header é um componente compartilhado com links para navegação. O projeto foi estruturado em pastas Components/e Pages/para melhor organização.

Funcionalidades ⬤
Buscador de CEP ( /) : Insira um CEP (8 dígitos), busca endereço via API pública (ViaCEP). Validações, carregamento, erros e botão para limpar.
Cartão de perfil ( /profile) : exibe dados de um perfil (nome, idade, status de estudante) com um botão que mostra um alerta.
Página de ID( /:id) : Extrai o ID da URL com useParams. Se o ID > 100, redirecionar para /usar useNavigate.
Header : Navegação comum em todas as páginas com links para as rotas principais.
404 (NotFoundPage) : Renderizada para qualquer rota inválida, com link de volta para home.
Pré-requisitos
Node.js (versão 14 ou superior) e npm instalados. Baixe em nodejs.org .
Editor de código (recomendado: VS Code).
Conhecimento básico de React e terminal.

Instalação ⬤

Clone ou baixe o projeto (ou crie um novo com Create React App e integre os arquivos).
Abra o terminal na pasta do projeto (ex.: cd minha-app-rotas).
Instalar as dependências:


## npm install

Isso instala o React e outras dependências básicas. Se não tiver React Router, rode:

##  npm install react-router-dom

Integração de Componentes Pré-existentes
Se você tem as massas originais buscador-cepe profile-card:

1. Copie o conteúdo de buscador-cep/src/BuscadorDeCEP.jsxpara src/Components/BuscadorDeCEP.jsx.
2. Copie buscador-cep/src/BuscadorDeCEP.csspara src/Components/BuscadorDeCEP.css.
3. Copie o conteúdo de profile-card/src/ProfileCard.jsxpara src/Components/ProfileCard.jsx.
4. Copie profile-card/src/ProfileCard.csspara src/Components/ProfileCard.css.
5. Ajuste de dados ou dados não ProfilePage.jsxnecessários (exemplo já incluído com dados fixos).

Como Rodar ⬤
1. No terminal, dentro da pasta do projeto, execute:

## npm start

Isso inicia o servidor de desenvolvimento.
O navegador abre automaticamente http://localhost:3000(ou outra porta se 3000 estiver ocupado; confirme com "Y").

2. Se houver um erro de porta ocupada ou cache, pare o servidor (Ctrl+C) e rode:

## npm start -- --reset-cache

3. Para construção de produção (opcional):

## npm run build

Gera uma pasta build/com arquivos otimizados. Sirva com npx serve -s build.

Como Testar ⬤

Acesse http://localhost:3000no navegador. O cabeçalho aparece em todas as páginas de navegação.

1. Página Inicial ( /) :

Renderiza o Buscador de CEP.
Teste: Digite 01001000(CEP de São Paulo) e clique em "Buscar" → Deve mostrar o endereço (ex.: Rua São Paulo, bairro República, São Paulo/SP).
Teste inválido: Digite 123→ Erro "CEP válido com 8 números".
Clique em “Limpar” → Limpar entrada e resultados.
Verifique o carregamento ("Carregando...") durante a busca.

2. Página de Perfil ( /profile) :

Clique no link "Cartão de Perfil" no Cabeçalho.
Renderiza o Profile Card com dados de exemplo (João Silva, 25 anos, Estudante).
Teste: Clique em "Mostrar Nome" → Alerta com "Nome: João Silva".

2. Página com ID ( /:id) :

Digite a URL: http://localhost:3000/50→ Mostra "ID da URL: 50".
Teste redirecionamento: http://localhost:3000/150→ Redireciona para /(ID > 100).
Teste não-numérico: http://localhost:3000/abc→ Vai para 404.

4. Página 404 :

Digite uma URL inválida: http://localhost:3000/qualquer-coisa→ Mostra "404 - Página Não Encontrada" com link para home.

## Dicas de Depuração :

Abra o Console do navegador (F12 → Console) para erros de JavaScript.
Se a busca do CEP falhar (CORS), teste em produção ou adicione "proxy": "https://viacep.com.br"no package.json.
Erros de importação: Verifique a estrutura de pastas e caminhos (ex.: ./Components/Header).

⬤
minha-app-rotas/
├── public/                 (arquivos estáticos: index.html, favicon)
├── src/
│   ├── App.jsx             (rotas principais com React Router)
│   ├── index.js            (entry point com BrowserRouter)
│   ├── Components/         (componentes reutilizáveis)
│   │   ├── Header.jsx      (navegação com links)
│   │   ├── BuscadorDeCEP.jsx (componente de busca de CEP)
│   │   ├── BuscadorDeCEP.css
│   │   ├── ProfileCard.jsx (componente de card de perfil)
│   │   └── ProfileCard.css
│   └── Pages/              (páginas renderizadas nas rotas)
│       ├── BuscadorPage.jsx (renderiza BuscadorDeCEP)
│       ├── ProfilePage.jsx (renderiza ProfileCard com props)
│       ├── IdPage.jsx      (rota dinâmica com useParams/useNavigate)
│       └── NotFoundPage.jsx (página 404)
├── package.json            (dependências: react, react-router-dom)
└── README.md               (este arquivo)
⬤

npm start: Roda em modo desenvolvimento.
npm run build: Gera build de produção.
npm test: Roda de testes (se configurada).
npm run eject: Expõe configurações do Webpack (não recomendado para iniciantes).

⚠️Atenção!

Este é um projeto desenvolvido para fins acadêmicos. Caso queira dar uma olhada no meu Git pessoal, acesse: 👉 github.com/Guilherme-alexandr