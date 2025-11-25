# Projeto — Clone do Twitter 𝕏

![React](https://img.shields.io/badge/React-18.0-blue?logo=react)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)
---

# 🎯 Qual é a intenção do projeto?

Este projeto foi criado para praticar e demonstrar as habilidades essenciais de um desenvolvedor Front-End Júnior, com foco em portfólio e aprendizado. Evidenciando na prática os principais conhecimentos esperados para uma vaga júnior. [Clique aqui para mais detalhes](#🧠-lista-dos-conceitos-técnicos-aplicados)


---

# ⚡ O que o projeto faz?

Esse projeto é um clone funcional e interativo do Twitter, atualmente chamado de X, implementado em React + Tailwind CSS,

O usuário pode:

* Publicar mensagens

* Ver novos posts surgindo automaticamente a cada 5s

* Curtir, comentar e retweetar (de forma simulada, já que não há envio real de comentários — apenas os contadores de interação aumentam visualmente de numeração ao serem clicados)

* Ver postagens com ou sem imagens, geradas aleatoriamente.

Além disso, o layout reproduz fielmente as três áreas clássicas do Twitter:

---

# 📱 Áreas Clássicas do Twitter


## 📌 1. Sidebar (menu lateral esquerdo)

Um menu lateral esquerdo (Sidebar) como a área de navegação.
Ele mostra os principais ícones do Twitter (como página inicial, mensagens, notificações etc.) e tem um botão grande de “Tweetar”.
Em telas menores, só aparecem os ícones, e em telas grandes aparecem os ícones e os nomes das opções.

---

## 📌 2. Main Feed (o meio da tela)

Possui um cabeçalho fixo com o título “For You”, seguido por um campo onde você pode escrever e publicar um tweet. Logo abaixo, os tweets são exibidos automaticamente na linha do tempo, cada um seguindo sua própria estrutura — com usuário, texto, horário, imagem (quando houver) e área de interações.

---

## 📌 3. Aside (coluna à direita)

Que contém 4 seções que desaparecem ao reduzir o tamanho da tela:

* **Search Twitter** — Um campo de busca com uma lupa onde o usuário poderia procurar algo (aqui é só decorativo).

* **Assinatura Premium** — Um pequeno card promocional com um botão “Subscribe”, simulando o Twitter Blue (serviço de assinatura paga).

* **Whats Happening** - Mostra os assuntos do momento (como se fossem as “trending topics”). Cada item mostra categoria, nome e (opcionalmente) contagem de tweets.

* **Who to Follow** - Sugere perfis incluindo nome, username, avatar e botão de seguir - "Follow".

Todo o layout usa tema escuro, cantos arredondados e espaçamentos que imitam o Twitter original.
Tudo foi pensado para que o visitante sinta como se estivesse usando uma versão simplificada do Twitter real — com design moderno, cores fiéis e interações intuitivas.
Esse projeto mostra não apenas o domínio técnico, mas também a atenção à experiência do usuário (UX), à organização visual (UI) e à fluidez da navegação.

---
# ⚙️ Como executar o projeto

1. Clonar o repositório

```bash
git clone https://github.com/seuusuario/twitter-clone.git
```

2. Instalar dependências

```bash
npm install
```

3. Rodar o servidor local

```bash
npm run dev
```

4. Acessar no navegador

```
http://localhost:5173
```

---

# 📁 Estrutura de pastas

```
src/
│
├── components/ → é a pasta onde ficam as “partes” visuais do site no navegador, como o menu lateral, a área de postagens e as seções com sugestões. Cada arquivo abaixo dentro dessa pasta representa um pedacinho da página.
│   ├── Sidebar.jsx          → mostra o menu lateral com os ícones e navegação.
│   ├── TwitterForm.jsx     → é o campo onde o usuário escreve e publica novos tweets.
│   ├── Tweet.jsx            → mostra cada postagem: texto, imagem, avatar,  botões de interações como curtir, comentar e compartilhar.
│   ├── TrendItem.jsx        → mostra os assuntos do momento, os “trending topics”.
│   ├── FollowItem.jsx       → mostra sugestões de pessoas para seguir.
│
├── utils/
│   └── generateImages.js   → é onde ficam funções de apoio que ajudam o site a funcionar, como a geração de imagens e avatares aleatórios.
│
├── App.jsx  → é o centro do projeto; junta todas as partes do site e define o que aparece na tela.
└── index.jsx → é o ponto de entrada que conecta a aplicação React ao navegador e faz tudo começar a funcionar.
```

---

# 🧠 O que acontece por trás da interface ?

![Demonstração do projeto](./src/assets/clone-twitter.gif)

O coração de todo o projeto de uma rede social é ter um bom feed — que é a parte onde aparecem suas postagens e as de outras pessoas, na tela central. Com as mensagens de texto, imagens, curtidas, comentários e compartilhamentos.

Quando o componente App é montado (ou seja, logo assim que a aplicação aparece na tela), o sistema começa automaticamente a criar frases aleatórias pré-definidas de 5 em 5 segundos.
Para simular um feed em tempo real, como se várias pessoas estivessem postando ao mesmo tempo, mesmo que você não esteja fazendo nada.
Esse comportamento é controlado por um "relógio interno" programado com o **useEffect**, que de tempos em tempos adiciona novas postagens.

E o interessante é que algumas dessas postagens vêm acompanhadas de uma imagem ilustrativa. Isso acontece porque o sistema, através da função que cria os tweets (`addNewTweet`), escolhe de forma aleatória se o tweet vai ter imagem ou não — com **30% de chance** de vir com imagem e **70%** de aparecer só o texto.

Essas imagens são geradas de forma automática por um serviço online gratuito, o **Picsum Photos**, que mostra fotos diferentes a cada atualização, dando a sensação de variedade e realismo para o feed.

Já as postagens manuais funcionam de forma parecida. Você tem uma área reservada para digitar seu próprio texto, com uma barra de ícones decorativos representando ferramentas como imagem, emoji e localização, e o botão azul "Tweet".
Quando você clica nesse botão, o texto que escreveu aparece imediatamente no topo do feed, como se fosse o tweet mais recente.

Por trás disso, existe um mecanismo interno chamado "estado", que é o responsável por guardar e atualizar as postagens que aparecem na tela.

No caso do projeto, existe um estado chamado **tweets**, que guarda todas as postagens em uma lista tratadas como objetos, e uma função chamada **setTweets**, que atualiza essa lista sempre que um novo tweet é criado — seja automaticamente pelo sistema, seja manualmente por você.

Toda vez que o **setTweets** é acionado, o site se atualiza automaticamente, recarregando o feed para mostrar o novo tweet no topo mantendo os anteriores logo abaixo.

Esse comportamento segue o padrão das redes sociais, que exibem as postagens em ordem inversa, ou seja, do mais recente para o mais antigo — também conhecido como **timeline**.

Depois de enviar sua mensagem, o campo de digitação é limpado automaticamente, deixando tudo pronto pra você escrever outro tweet.

---

# 🧱 Explicando a estrutura de um tweet

![Exemplo de tweet exibido no feed](./src/assets/estrutura-twitter.png)

**👤 User:**

É o nome fixo do autor da postagem, usado como exemplo para representar qualquer pessoa publicando no feed.

**🔵 Avatar:**

É a imagem de perfil automática de cada tweet ao lado esquerdo do usuário.
Gerado automaticamente pelo site Gravatar, que gera um ícone geométrico exclusivo baseado em um código aleatório.
Cada tweet tem um avatar diferente, no tamanho 40x40 pixels, definido na URL, mesmo sem foto real.

**🆔 @user273:**

É o nome de usuário aleatório.
Formado por “user” + um número aleatório (nesse caso, 273) e exibido com o símbolo @, simulando o formato de redes sociais como o Twitter.
Esse número muda a cada tweet.

**💬 Mensagem:**

É a frase de conteúdo do tweet, ou seja, a mensagem em texto.
Que pode ser digitada por você ou gerada automaticamente pelo sistema a cada 5 segundos (simulando postagens de outras pessoas).

**🖼️ Imagem ilustrativa (opcional):**

Alguns tweets vêm acompanhados de uma imagem gerada automaticamente pelo serviço gratuito **Picsum Photos**, com tamanho 600x400 pixels.
Essa imagem aparece em apenas **40%** dos tweets, porque o código usa a condição `Math.random() > 0.6` — ou seja, há **60% de chance** de não ter imagem e **40% de chance** de ter.

**🕓 Horário (10:43):**
É o horário exato em que o tweet foi criado, mostrado apenas com hora e minuto.
Essa informação é gerada automaticamente no momento da postagem.

**💬 🔁 ❤️ Barra de interações:**
Uma linha de ícones abaixo do texto (e da imagem, quando houver), ficam os botões de interação:

* 💬 Comentário
* 🔁 Retweet (repostar)
* ❤️ Curtida

Esses ícones vêm da biblioteca **Font Awesome**.
Eles são interativos — mudam de aparência quando o mouse passa por cima e aumentam o número ao lado a cada clique.

---
# 🧠 Lista dos Conceitos Técnicos Aplicados

| Conceitos                                                      | Onde são usados                                                                                                                                                                                                                                                                                     | Disponível em                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| **Hooks do React**                                            | No `useState` para armazenar e atualizar dados (tweets, curtidas, comentários, retweets). No `useEffect` para gerar novos tweets automaticamente a cada 5 segundos (efeito colateral com `setInterval`). E no `useRef` para acessar o valor do campo de texto do formulário sem re-renderizar o componente. | App.jsx, Tweet.jsx, TwitterForm.jsx        |
| **Comunicação entre componentes (Props e relação Pai–Filho)** | O componente App envia a função `onTweet` para TwitterForm, permitindo que o formulário adicione novos tweets ao feed.                                                                                                                                                                           | App.jsx, TwitterForm.jsx                   |
| **Renderização condicional**                                  | Há Exibição de conteúdo apenas quando há dados disponíveis — imagem (`tweet.image`) e contadores (`tweetCount`).                                                                                                                                                                                    | Tweet.jsx, TrendItem.jsx                   |
| **Funções utilitárias**                                       | O `getAvatar(email)`: que gera ícones únicos de perfil usando hash MD5 e Gravatar. E o `getRandomImage()`: gera imagens aleatórias simulando conteúdo real.                                                                                                                                                | App.jsx, FollowItem.jsx, generateImages.js |
| **Estilização responsiva com Tailwind CSS**                   | Contém o uso de classes utilitárias (`flex`, `rounded-full`, `bg-gray-800`, etc.) para layout, espaçamento, cores e efeitos de hover.                                                                                                                                                                     | Em todo o projeto                             |
| **Responsividade (breakpoint xl)**                            | O layout adapta-se a telas grandes: sidebars e menus são exibidos apenas a partir do breakpoint `xl` (≥1280px).                                                                                                                                                                                  | App.jsx, Sidebar.jsx                       |
| **Organização modular de componentes**                        | Cada parte da interface (Sidebar, Tweet, TwitterForm, FollowItem, TrendItem) foi separada em componentes independentes e reutilizáveis.                                                                                                                                                          | Estrutura geral do projeto                 |
| **Interatividade simulada**                                   | Os contadores de curtidas, retweets e comentários atualizam-se dinamicamente conforme o usuário interage.                                                                                                                                                                                           | Tweet.jsx                                  |
| **Simulação de tempo real**                                   | Gerando automáticamente novos tweets em intervalos de 5 segundos, criando a sensação de feed ativo.                                                                                                                                                                                                | App.jsx                                    |

---

# 🔐 Tecnologias usadas

São como se fossem os materiais e ferramentas usadas na construção de uma casa. São as bibliotecas e serviços externos que o projeto depende para montar o sistema e funcionar corretamente, ter sua aparência moderna e se comportar.

| **Biblioteca / Serviço** | **Uso**                                                 |
| ------------------------ | ------------------------------------------------------- |
| **React**                | Base do projeto e construção da interface               |
| **Tailwind CSS**         | Estilização rápida, responsiva e moderna                |
| **CryptoJS**             | Gera hash para avatares únicos (uma impressão digital matemática)                        |
| **Font Awesome**         | Ícones de interação (curtir, comentar, retweetar, etc.) |
| **UUID**                 | Gera IDs únicos para cada tweet                        |
| **Picsum Photos**        | Fornece imagens aleatórias para o feed                 |

---

# 🎨 Estilo e aparência do projeto

O visual do projeto foi todo construído com uma ferramenta chamada **Tailwind CSS**, que ajuda a montar o design de forma rápida e organizada. Em vez de criar arquivos separados de estilos, tudo é feito diretamente no código, usando pequenas palavras que representam cores, tamanhos e espaçamentos (como `bg-gray-800`, `text-white`, `rounded-full`, `hover:bg-gray-700`, entre outras). Utilizando `flexbox` para estrutura flexível de layout, `transition` para as animações suaves e `xl:hidden` e `xl:inline` para controle responsivo para diferentes tamanhos de tela.

O resultado é um visual muito próximo do Twitter original, com:

* Tema escuro, trazendo conforto visual e modernidade.
* Botões e avatares arredondados, que deixam tudo mais suave e agradável.
* Efeitos sutis ao passar o mouse (hover), tornando as interações mais naturais.
* Espaçamentos bem equilibrados entre os elementos, facilitando a leitura e navegação.
* Ícones modernos do Font Awesome, que ajudam na identificação rápida das ações (curtir, comentar, retweetar etc.).
* Adaptação automática ao tamanho da tela, garantindo uma boa experiência tanto em computadores quanto em celulares.

Em resumo, o design combina praticidade, velocidade e fidelidade visual, criando uma interface moderna, limpa e intuitiva, que reflete bem a experiência real do Twitter.
Essa abordagem elimina a necessidade de arquivos CSS externos, tornando o desenvolvimento mais ágil e consistente.

---


# ⚙️ Possibilidades futuras

A estrutura atual já permite que o projeto evolua naturalmente. Ele pode futuramente:

* Ser conectado a um banco de dados real para armazenar tweets;
* Permitir login de usuários;
* Ter um sistema de perfis e notificações;
* Mostrar tweets reais vindos de uma API.

---

# ✅ Conclusão

De forma resumida, este projeto combina **organização, design e interatividade**. Ele mostra como é possível criar uma experiência próxima de uma rede social real apenas com lógica de interface — sem usar servidores nem banco de dados. Cada parte foi feita para ser independente, reutilizável e fácil de entender.

O resultado é um site dinâmico, leve e bem estruturado, ideal para mostrar o domínio das principais práticas usadas por um desenvolvedor front-end jr moderno.

--- 

# 👨‍💻 Desenvolvido por  

| Nome       | Função                                   | Contato                                   |
|-----------|-------------------------------------------|--------------------------------------------|
| **Murilo Jr** | Desenvolvedor Front-End Júnior<br>React · Tailwind CSS | [LinkedIn](https://linkedin.com) · [GitHub](https://github.com) |






