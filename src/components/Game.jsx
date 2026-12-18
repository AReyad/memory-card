import { Cards } from "./Cards";
import { useEffect, useState } from "react";

export function Game() {
  const [ selectedIds, setSelectedIds ] = useState([]);
  const [ currentScore, setCurrentScore ] = useState(0);
  const [ bestScore, setBestScore ] = useState(0);
  const [ imagesData, setImagesData ] = useState([]);
  const maxCardsCount = 8;

  useEffect(() => {
    const url = `https://rickandmortyapi.com/api/character`;
    fetch(url).then(response => {
      if(!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
      }).then(data => {
        setImagesData(data.results.slice(0, maxCardsCount));
      }
    );

    return () => {
        setImagesData([]);
      }
  }, []);

  function handleClick(e) {
    const id = e.target.id;
    setImagesData(shuffle([...imagesData]));
    if(selectedIds.includes(id)) return gameOver();
    setCurrentScore(p => p + 1);
    setSelectedIds([...selectedIds, id]);
  }
  
  function gameOver() {
    if(currentScore > bestScore) setBestScore(currentScore);
    setCurrentScore(0);
    setSelectedIds([]);
  }

  function shuffle(array) {
    for(let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    };
    return array;
  };

  return (
    <>
      <div className="scores">
      <div>
        <h3>Current Score</h3> <span className="current-score">{currentScore}</span>
      </div>
      <div>
        <h3>Best Score </h3> <span className="best-score">{bestScore}</span>
      </div>
      </div>
      <Cards onClick={handleClick} imagesData={imagesData} />
    </>
  )
}