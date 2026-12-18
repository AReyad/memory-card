
export function Card({ id, imgSrc, imgAlt, onClick }) {
  return (
    <div onClick={onClick} className="card">
      <img src={imgSrc} alt={imgAlt} id={id} />
    </div>
  );
};