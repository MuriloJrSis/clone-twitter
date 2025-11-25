import {
  faChartBar,
  faComment,
  faEllipsisH,
  faHeart,
  faRetweet,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

//Contador de Engajamento ou Métricas de Interação
export function Tweet({ tweet }) {
  const [comments, setComments] = useState(0);
  const [like, setLikes] = useState(0);
  const [retweet, setRetweet] = useState(0);

  //Controlador de incremento do contador
  function handleAction(action) {
    switch (action) {
      case "like":
        setLikes((likes) => likes + 1);
        break;

      case "retweet":
        setRetweet((retweets) => retweets + 1);
        break;

      default:
        setComments((comments) => comments + 1);
        break;
    }
  }
  //Renderiza todos os dados do Tweet
  return (
    <article className="border-b border-gray-800 p-4 hover:bg-gray-800 transition duration-200">
      <div className="flex space-x-3">
        <img
          src={tweet.avatar}
          alt="user avatar"
          className="rounded-full w-12 h-12"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold">{tweet.name}</span>
              <span className="text-gray-500 ml-2">@{tweet.username}</span>
              <span className="text-gray-500 ml-2">{tweet.time}</span>
            </div>
            <FontAwesomeIcon icon={faEllipsisH} className="text-gray-500" />
          </div>
          <p className="mt-2">{tweet.content}</p>
          {tweet.image && (
            <img
              src={tweet.image}
              className="mt-3 rounded-2xl max-w-full h-auto"
              alt="user image content"
            />
          )}
          <div className="flex justify-between mt-4 text-gray-500 ">
            <button
              aria-label="Comentar"
              className="flex items-center hover:text-blue-400"
              onClick={() => handleAction("comment")}
            >
              <FontAwesomeIcon icon={faComment} />
              <span className="ml-2">{comments}</span>
            </button>

            <button
              aria-label="Retweetar"
              className="flex items-center hover:text-green-400"
              onClick={() => handleAction("retweet")}
            >
              <FontAwesomeIcon icon={faRetweet} />
              <span className="ml-2">{retweet}</span>
            </button>

            <button
              aria-label="Curtir"
              className="flex items-center hover:text-red-400"
              onClick={() => handleAction("like")}
            >
              <FontAwesomeIcon icon={faHeart} />
              <span className="ml-2">{like}</span>
            </button>

            <div className="flex items-center cursor-pointer hover:text-blue-400">
              <FontAwesomeIcon icon={faChartBar} />
            </div>
            <div className="flex items-center cursor-pointer hover:text-blue-400">
              <FontAwesomeIcon icon={faUpload} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
