## Zeus - Sistema de Gestão Interna da Comp Júnior
Uma aplicativo mobile (front-end) desenvolvido para o Desafio Final da trilha de Mobile da Comp Júnior. É um sistema de gerenciamento, basicamente, e foca na organização de informações internas da empresa. Tem seis categorias/abas: Membros, Penalidades, Eventos, Projetos, Clientes e Orçamentos. O sistema permite o cadastro, visualização, edição e exclusão de dados (CRUD).

## Tecnologias Utilizadas e Justificativas Técnicas
**React Native com Expo:** Foi a recomendação, tanto do documento do Desafio Final quanto do orientador da trilha, logo é auto-justificável. Também por permitir a visualização em tempo real através do Expo Go no celular, principalmente, e eliminar a necessidade de configuração nativa complexa.

**Expo Router:** Escolhi para gerenciar a transição entre as seis áreas do sistema, porque simplifica o trabalho e não preciso de um App.js/App.tsx nem um Index.js. A navegação com Expo Router é baseada em estrutura de pastas, o que torna o projeto mais organizado e intuitivo. Permite navegação por abas (tabs) e rotas dinâmicas ([id]) de forma bem mais simples de fazer.

**Typescript:** Linguagem base para a construção da lógica do front-end do sistema, que escolhi com base na minha propria pesquisa sobre o assunto, já que não tinham diretrizes exatas sobre qual linguagem usar no documento. Além disso, a própria documentação do Expo recomenda o uso de Typescript no lugar de Javascript.

**AsyncStorage:** Foi o que usei para persistência local de dados no React Native, já que Permite que os dados cadastrados persistam mesmo após o fechamento do aplicativo, sem precisar de backend. Usei para solucionar a parte de cadastro do CRUD, já que ao exibir os detalhes de um item cadastrado, nada aparecia, com AsyncStorage, não preciso atualizar os mocks.

**Context API (TemaContext):** Utilizada para gerenciar o tema (tema claro/escuro) globalmente. Sem ela, eu precisaria passar o tema como parâmetro de componente em componente por toda a árvore do app, e isso ficaria muito confuso e difícil de manter. Com o Context, qualquer componente acessa o tema diretamente, sem intermediários.

**@expo/vector-icons:** Biblioteca de ícones que já vem integrada ao Expo. Usei para os ícones das abas de navegação, botões de ação nos cards (lápis e lixeira) e ilustrações nas telas vazias.

**expo-linking:** Dependência necessária pro Expo Router funcionar. Sem ela, o app retorna erro de bundling.

## Estrutura do Projeto
 
```
zeus-app/
├── app/
│   ├── index.tsx                  # Tela inicial (splash)
│   ├── _layout.tsx                # Layout raiz com Stack Navigator
│   ├── (tabs)/
│   │   ├── _layout.tsx            # Configuração das abas
│   │   ├── membros.tsx
│   │   ├── eventos.tsx
│   │   ├── projetos.tsx
│   │   ├── clientes.tsx
│   │   ├── penalidades.tsx
│   │   └── orcamentos.tsx
│   ├── membro/[id].tsx            # Tela de detalhe
│   ├── evento/[id].tsx
│   ├── projeto/[id].tsx
│   ├── cliente/[id].tsx
│   ├── penalidade/[id].tsx
│   └── orcamento/[id].tsx
├── components/
│   ├── Card.tsx                   # Card reutilizável com avatar, badge e ações
│   ├── BotaoAdicionar.tsx         # Botão flutuante de adicionar
│   ├── DicaInteracao.tsx          # Dicas de uso para o usuário
│   ├── ListaVazia.tsx             # Tela vazia com ícone e mensagem
│   ├── Avatar.tsx                 # Avatar com iniciais geradas automaticamente
│   └── Badge.tsx                  # Badge colorido de status
├── contexts/
│   └── TemaContext.tsx            # Context de dark/light mode
├── constants/
│   └── cores.ts                   # Paleta de cores dark e light
├── data/
│   ├── membros.json
│   ├── eventos.json
│   ├── projetos.json
│   ├── clientes.json
│   ├── penalidades.json
│   └── orcamentos.json
└── assets/
    └── logo.png                   # Logo do Zeus
```

## Instruções de Execução
**Pré-requisitos:** Node.js (v18 ou superior), npm (v9 ou superior), Expo Go instalado no celular

**Passo a passo:** Clone o repositório: git clone https://github.com/chrismlps/projetomobile_compjunior.git
cd trilha_mobile_compJ
Instale as dependências: npm install --legacy-peer-deps
Inicie o projeto: npx expo start
Escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS).
(Use npx expo start --tunnel para conexão via internet caso dê problemas de rede.)

Tocar no card → Ver detalhes
Tocar no lápis → Editar item
Tocar na lixeira → Deletar item (com confirmação)
Botão + → Adicionar novo item

Persistência
Todos os dados são salvos localmente com AsyncStorage. Ao fechar e reabrir o app, os dados permanecem.

## Autor
Christian Migeul Lopes
Trainee — Trilha Mobile da Comp Júnior, 2026 - 1
GitHub: @chrismlps
