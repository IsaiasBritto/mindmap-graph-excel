import { useEffect, useRef } from "react";
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";
import data from "../data/graph.json";

cytoscape.use(dagre);

export default function GraphView() {
  const cyRef = useRef(null);

useEffect(() => {
  const cy = cytoscape({
    container: cyRef.current,
    elements: [...data.nodes, ...data.edges],

    style: [
      {
        selector: "node",
        style: {
          label: "data(label)",
          color: "#fff",
          "text-valign": "center",
          "text-halign": "center",
          "font-size": 12,
          padding: "10px",

          "background-color": (ele) => {
            const degree = ele.data("degree") || 0;

            if (degree <= 1) return "#2ECC40";
            if (degree <= 3) return "#FFDC00";
            if (degree <= 5) return "#FF851B";
            return "#FF4136";
          },
            width: (ele) => 70 + (ele.data("degree") || 0) * 10,
            height: (ele) => 70 + (ele.data("degree") || 0) * 10
        }
      },
      {
        selector: "edge",
        style: {
          width: 2,
          "line-color": "#ccc",
          "target-arrow-color": "#ccc",
          "target-arrow-shape": "triangle"
        }
      }
    ],

    layout: {
      name: "dagre",
      rankDir: "TB"
    }
  });

  // 👇 AQUI entra o seu código
  cy.nodes().forEach((node) => {
    const degree = node.connectedEdges().length;
    node.data("degree", degree);
  });

  // 👇 força o Cytoscape a recalcular o estilo
  cy.style().update();

  // clique
  cy.on("tap", "node", (evt) => {
    console.log("Node clicado:", evt.target.data());
  });

  return () => cy.destroy();
}, []);

  return (
  <div
    ref={cyRef}
    style={{
      width: "100vw",
      height: "100vh",
      position: "absolute",
      top: 0,
      left: 0
    }}
  />
);
}
