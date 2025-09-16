export const Card = ({
  data: { id, tittel, pris, ingredienser, kategori, image },
}) => {
  return (
    <div className="card">
      <img src={image} alt={tittel} />
      <div className="top-row">
        <h3>{tittel}</h3>
        <p className="price">{pris}</p>
      </div>
      <div className="pill">
        <p className="pill-name">{kategori}</p>
      </div>
      <div className="divider"></div>
      <div className="description-block">
        <p className="label">Ingredienser</p>
        <p>{ingredienser}</p>
      </div>
    </div>
  );
};
