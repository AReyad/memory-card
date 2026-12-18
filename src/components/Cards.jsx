import { Card } from "./Card";

export function Cards({ onClick, imagesData }) {
  const cards = imagesData.map(imgData => <Card key={imgData.id} id={imgData.id} imgSrc={imgData.image} imgAlt={imgData.name} onClick={onClick}/>);
  
  return (
    <div className="cards">
      {cards}
    </div>
  )
}