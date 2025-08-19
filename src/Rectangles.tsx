import './Rectangle.css';
import Rectangle from './Rectangle';


type RectangleProps = {
    items: string[];
  };
  

function Rectangles(props: RectangleProps) {
  return (
    <div className="rectangle-panel">
        <header className="rectangle-header">
        <p>
          Welcome to Rectangle Land
        </p>
      </header>
    <div className="rectangle-container" >
        {props.items.map(_ => (
            <Rectangle />
        ))}
    </div>
    </div>
  );
}

export default Rectangles;
