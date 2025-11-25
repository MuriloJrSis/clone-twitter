import { Sidebar } from "./components/Sidebar";
import { TwitterForm } from "./components/TwitterForm";
import { TrendItem } from "./components/TrendItem";
import { Tweet } from "./components/Tweet";
import { FollowItem } from "./components/FollowItem";
import { v4 } from "uuid";
import { getAvatar, getRandomImage } from "./utils/generateImages";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

function App() {
  // Armazenador da lista de tweets (feed)
  const [tweets, setTweets] = useState([]);

  // Adiciona postagens(tweets) a cada 5 segundos para simular um feed em tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      addNewRandomTweets();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Seleciona uma mensagem aleatória da lista(array) com apenas 30% acompanhada de uma imagem.
  const addNewRandomTweets = () => {
    const randomTweets = [
      "Acabei de entrar no clone do Twitter! Estou animado para me conectar com todos aqui. #NovoUsuário",
      "Mais um dia, mais uma linha de código. Continuem avançando, colegas desenvolvedores! #VidaDeCodificação",
      "Quem mais vai ficar acordado até tarde para assistir à chuva de meteoros hoje à noite? #CéuNoturno",
      "Lembrete: seja gentil consigo mesmo e com os outros. Um pouco de compaixão faz toda a diferença. #Positividade",
      "Dica técnica do dia: sempre faça backup dos seus dados! Você vai agradecer a si mesmo mais tarde. #ConselhoTecnológico",
    ];
    const randomTweet =
      randomTweets[Math.floor(Math.random() * randomTweets.length)];

    addNewTweet(randomTweet, Math.random() > 0.7);
  };
  
  // Cria um novo tweet com postagem atual no topo e anterior abaixo.
  const addNewTweet = (content, includeImage = false) => {
    const newTweet = {
      id: v4(),
      name: "User",
      username: `user${Math.floor(Math.random() * 1000)}`,
      avatar: getAvatar(`user${Math.floor(Math.random() * 1000)}@email.com`),
      content,
      time: new Date().toLocaleString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: includeImage ? getRandomImage() : null,
      likes: 0,
      retweets: 0,
      comments: 0,
    };

    setTweets((prevTweets) => [newTweet, ...prevTweets]);
  };

  return (
    <div className="flex mx-auto max-w-7xl ">
      <Sidebar />
      
      {/* Exibi o Título do Feed dentro da area principal da página(Timeline)*/}
      <main className="flex-grow border-l border-r border-gray-700 max-w-xl">
        <header className="sticky top-0 z-10 bg-opacity-80 backdrop-blur-sm">
          <h2 className="px-4 py-3 text-xl font-bold">For You</h2>
        </header>

        {/*Formulario que Exibi postagens(tweets) do usuario com 40% das vezes acompanhanhada de uma imagem aleatoria 
        */}
        <TwitterForm
          onTweet={(content) => addNewTweet(content, Math.random() > 0.6)}
        />

        {/* Renderiza o feed (fluxo de conteudo em uma lista/array de tweets) */}
        <div>
          {tweets.map((tweet) => (
            <Tweet key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </main>

      {/* Renderiza a Sidebar direita */}
      <aside className="hidden xl:block w-80 px-4">
        <div className="sticky top-0 pt-2 ">
          
          {/* Renderiza a Barra de pesquisa (Search Twitter) */}
          <div className="relative">
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute top-3 left-3 text-gray-500"
            />
            <input
              placeholder="Search Twitter"
              className="w-full text-white bg-gray-800 rounded-full outline-none py-2 pl-10 pr-4"
            />
          </div>

          {/* Renderiza o Card de Inscrição de Assinaturas Premium */}
          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Subscribe to Premium</h2>
            <p className="text-gray-500 mb-4">
              Subscrive to unlock new features and if eligible, receive a share
              of ads revenue.
            </p>
            <button className="bg-twitter-blue text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition duration-200">
              Subscribe
            </button>
          </div>

          {/* Renderiza o Trending topics (assuntos mais comentados e compartilhados)*/}
          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Whats Happening</h2>
            <TrendItem category="NFL + LIVE" name="Cardinals at Bills" />
            <TrendItem category="Sports . Trending" name="Kyle Dugger" />
            <TrendItem
              category="Sports . Trending"
              name="Anthony Richardson"
              tweetCount="13,445"
            />
            <TrendItem
              category="Sports . Trending"
              name="Bryce Young"
              tweetCount="5,125"
            />
            <TrendItem
              category="Sports . Trending"
              name="Daboll"
              tweetCount="1,342"
            />
          </div>
          
          {/* Renderiza as Sugestões de Perfis */}
          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Who to Follow</h2>
            <FollowItem name="Bill Gates" username="BillGates" />
            <FollowItem name="Will Smith" username="Wills" />
          </div>
        </div>
      </aside>
    </div>
  );
}

export default App;
