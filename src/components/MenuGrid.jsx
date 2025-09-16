import { Card } from "./Card";
export const MenuGrid = (props) => {
  return (
    <div className="menu-container">
      <h1>Meny</h1>
      <div className="menu-grid">
        {props.data.map((dish) => {
          return <Card key={dish.id} data={dish} />;
        })}
      </div>
    </div>
  );
};
