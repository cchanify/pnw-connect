import React from 'react';
//import logo from './logo.svg';
import './App.css';
import { Button } from 'reactstrap';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="p-5 mb-4 bg-light rounded-3">
          <h1 className="App-title">
            <span role="img" aria-label="UmbrellaFire">☔🔥☔</span>
          </h1>
          <p className="App-description">
            Connecting Founders to PNW based investors.
          </p>
          <div>
            <Button
            color= "primary"
            size="lg"
            active
            className="btn btn-primary"
            href="https://airtable.com/shrFam7a6yzHCLXk2"
            target="_blank"
            rel="noopener noreferrer">
              Founders
            </Button>{' '}


            <Button
            color= "primary"
            size="lg"
            active
            className="btn btn-primary"
            href="https://airtable.com/shrrJDuLj2R9hINCt"
            target="_blank"
            rel="noopener noreferrer"
            >
              Investors
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
