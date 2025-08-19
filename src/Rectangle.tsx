import { useState } from 'react';
import './Rectangle.css';
import { Person } from './DataFetcher';

type RectangleProps = {
    person: Person
};

function Rectangle(props: RectangleProps) {
  const [infoShowing, setInfoShowing] = useState(false);

  return (
    <div className="rectangle">
        <p className="rectangle-text">{infoShowing ? props.person.info : props.person.name}</p>
        <button onClick={()=>setInfoShowing(!infoShowing)} className="view-info-button">
            <p className="view-info-text">View Info</p></button>
    </div>
  );
}

export default Rectangle;
