# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# 🧠 Mindmap Navegável de Sistemas (React + Cytoscape + Excel)

Projeto para visualizar dependências entre sistemas em formato de grafo navegável, com ingestão de dados via Excel (.xlsx).

---

# 🚀 Visão geral

Este projeto permite:

- Visualizar sistemas e dependências
- Identificar pontos críticos (alto acoplamento)
- Atualizar o grafo via Excel
- Simular impacto de mudanças

---

# 🏗️ Arquitetura

```text
Excel (.xlsx)
   ↓
Script Node.js (import-xlsx.js)
   ↓
graph.json
   ↓
React + Cytoscape
   ↓
Visualização interativa
📦 Tecnologias utilizadas
React (Vite)
Cytoscape.js
cytoscape-dagre (layout)
xlsx (leitura de Excel)
📁 Estrutura do projeto
mindmap-graph/
 ├── import-xlsx.js
 ├── package.json
 ├── src/
 │   ├── App.jsx
 │   ├── main.jsx
 │   ├── styles.css
 │   ├── components/
 │   │   └── GraphView.jsx
 │   └── data/
 │       ├── data.xlsx
 │       └── graph.json
⚙️ Instalação
npm install
npm install cytoscape cytoscape-dagre xlsx
📊 Estrutura do Excel

O arquivo data.xlsx deve conter duas abas:

Aba 1: systems
id	label	type
APP	App Mobile	canal
API	API Gateway	integracao
CRM	CRM	core
DB	DB Clientes	dados
Aba 2: dependencies
source	target
APP	API
API	CRM
CRM	DB
🔄 Script de importação

Arquivo: import-xlsx.js

import fs from "fs";
import XLSX from "xlsx";

const workbook = XLSX.readFile("src/data/data.xlsx");

const systemsSheet = workbook.Sheets["systems"];
const dependenciesSheet = workbook.Sheets["dependencies"];

const systems = XLSX.utils.sheet_to_json(systemsSheet);
const dependencies = XLSX.utils.sheet_to_json(dependenciesSheet);

const nodes = systems.map((sys) => ({
  data: {
    id: String(sys.id).trim(),
    label: sys.label || sys.id,
    type: sys.type || "default"
  }
}));

const edges = dependencies.map((dep) => ({
  data: {
    source: String(dep.source).trim(),
    target: String(dep.target).trim()
  }
}));

const graph = { nodes, edges };

fs.writeFileSync(
  "src/data/graph.json",
  JSON.stringify(graph, null, 2)
);

console.log("✅ graph.json gerado com sucesso!");
▶️ Execução
Rodar apenas o import
npm run import
Rodar projeto com import automático
npm run dev
⚙️ Scripts do package.json
"scripts": {
  "import": "node import-xlsx.js",
  "dev": "npm run import && vite",
  "build": "vite build",
  "preview": "vite preview"
}
🧩 Visualização do grafo

O grafo é renderizado com:

Layout automático (dagre)
Zoom e pan
Cores por criticidade (grau de dependência)
Tamanho proporcional ao número de conexões
🎨 Regras visuais
Grau de dependência	Cor
Baixo	Verde
Médio	Amarelo
Alto	Laranja
Crítico	Vermelho
