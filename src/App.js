import React from "react";
import Weather from "./Weather";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <Weather defaultCity="Sydney" />

        <footer>coded by renee singh</footer>
      </div>
    </div>
  );
}
