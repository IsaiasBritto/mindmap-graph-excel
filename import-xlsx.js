import fs from "node:fs";
import XLSX from "xlsx";

// 📥 Lê o arquivo Excel
const workbook = XLSX.readFile("src/data/data.xlsx");

// 📄 Abas
const systemsSheet = workbook.Sheets["systems"];
const dependenciesSheet = workbook.Sheets["dependencies"];

// 🔄 Converte para JSON
const systems = XLSX.utils.sheet_to_json(systemsSheet);
const dependencies = XLSX.utils.sheet_to_json(dependenciesSheet);

// 🧩 Monta nodes
const nodes = systems.map((sys) => ({
  data: {
    id: String(sys.id).trim(),
    label: sys.label || sys.id,
    type: sys.type || "default"
  }
}));

// 🔗 Monta edges
const edges = dependencies.map((dep) => ({
  data: {
    source: String(dep.source).trim(),
    target: String(dep.target).trim()
  }
}));

// 📦 Estrutura final
const graph = {
  nodes,
  edges
};

// 💾 Salva arquivo
fs.writeFileSync(
  "src/data/graph.json",
  JSON.stringify(graph, null, 2)
);

console.log("✅ graph.json gerado com sucesso!");