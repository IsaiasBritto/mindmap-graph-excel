# 🧠 Mindmap Navegável de Sistemas (React + Cytoscape + Excel)

Projeto para visualizar dependências entre sistemas em formato de grafo navegável, com ingestão de dados via Excel (.xlsx).

---

## 🚀 Visão geral
- Visualizar sistemas e dependências  
- Identificar pontos críticos  
- Atualizar via Excel  
- Simular impacto  

---

## 🏗️ Arquitetura
Excel (.xlsx) → Script Node → graph.json → React + Cytoscape

---

## 📁 Estrutura
mindmap-graph/
 ├── import-xlsx.js
 ├── package.json
 ├── src/
 │   ├── components/GraphView.jsx
 │   └── data/
 │       ├── data.xlsx
 │       └── graph.json

---

## ⚙️ Instalação
npm install
npm install cytoscape cytoscape-dagre xlsx

---

## ▶️ Execução
npm run dev

---

## 📊 Estrutura Excel
Aba systems: id, label, type  
Aba dependencies: source, target  

---

## 🔄 Script
(veja arquivo import-xlsx.js)

---

## 🔎 Troubleshooting
- Verifique caminhos
- Confirme nomes de abas
- Valide JSON gerado

---

## 🚀 Próximos passos
- Highlight de impacto
- Integração com API
- Métricas de dependência
