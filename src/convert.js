import fs from "node:fs";

const csv = fs.readFileSync("data.csv", "utf-8");

const lines = csv.split("\n").slice(1);

const nodesSet = new Set();
const edges = [];

lines.forEach(line => {
  if (!line.trim()) return;

  const [source, target] = line.split(",");

  nodesSet.add(source.trim());
  nodesSet.add(target.trim());

  edges.push({
    data: {
      source: source.trim(),
      target: target.trim()
    }
  });
});

const nodes = Array.from(nodesSet).map(id => ({
  data: {
    id,
    label: id
  }
}));

const graph = { nodes, edges };

fs.writeFileSync("graph.json", JSON.stringify(graph, null, 2));

console.log("graph.json gerado!");