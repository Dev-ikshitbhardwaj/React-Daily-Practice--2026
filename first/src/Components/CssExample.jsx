import React from "react";

const mystyle = {
  heading: {
    backgroundColor: "red",
    color: "white",
    padding: 10,
    textAlign: "center",
  },

  pargraph: {
    backgroundColor: "red",
    color: "white",
    padding: 10,
    textAlign: "center",
  },

  purple: {
    backgroundColor: "purple",
  },
  green: {
    backgroundColor: "green",
  },
  black: {
    backgroundColor: "black",
  },
};

export default function CssExample() {
  return (
    <div className="main">
      <div className="center">
        <h1
          style={{
            backgroundColor: "navy",
            color: "white",
            padding: 20,
            textAlign: "center",
          }}
        >
          Lorem.
        </h1>
        <h1>Commodi.</h1>
        <h1 style={{ ...mystyle, ...mystyle.purple }}>Voluptatum?</h1>
        <h1>Praesentium.</h1>
        <h1>Rem.</h1>

        <p style={mystyle.heading}>Lorem.</p>
        <p style={mystyle.pargraph}>Dolores!</p>
        <p>Ex.</p>
        <p
          style={{
            backgroundColor: "yellow",
            color: "black",
            padding: 20,
            textAlign: "justify",
          }}
        >
          Quasi.
        </p>
        <p>Quis!</p>
      </div>
    </div>
  );
}
