import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Rectangles from './Rectangles';
import fetchData, { Person } from './DataFetcher'

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
let items: Person[] = fetchData();
root.render(
  <React.StrictMode>
    <Rectangles items={items} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
