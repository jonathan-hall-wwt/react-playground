import './Rectangle.css';
import Rectangle from './Rectangle';
import { Person } from './DataFetcher'


type RectangleProps = {
    items: Person[];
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
        {props.items.map(item => (
            <Rectangle person={item}/>
        ))}
    </div>
    </div>
  );
}

export default Rectangles;
