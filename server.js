const express = require('express');
const app = express();
app.use(express.json());
const delay = ms => new Promise(r => setTimeout(r, ms));

// Busca com latência variável (simula instabilidade de rede)
app.get('/busca', async (req, res) => {
  const q = req.query.q || '';
  // Queries curtas demoram mais (simula problema real)
  const latencia = q.length <= 2 ? 500 : 100;
  await delay(latencia);
  const resultados = ['javascript', 'java', 'python', 'typescript', 'nodejs']
    .filter(t => t.includes(q.toLowerCase()))
    .map(t => ({ nome: t }));
  res.json({ query: q, resultados });
});

// BUG: race condition — query antiga pode sobrescrever query nova
let ultimoResultado = null;
async function buscarSemProtecao(query) {
  const r = await fetch('http://localhost:3000/busca?q=' + query);
  const dados = await r.json();
  ultimoResultado = dados; // BUG: pode ser sobrescrito por query mais antiga
  return dados;
}

app.get('/teste-race', async (req, res) => {
  ultimoResultado = null;
  // Simula usuário digitando 'jo' depois 'joa' rapidamente
  const [, ] = await Promise.all([
    buscarSemProtecao('jo'),  // demora 500ms
    new Promise(resolve => setTimeout(() => buscarSemProtecao('joa').then(resolve), 50)), // demora 100ms
  ]);
  await delay(600); // aguarda ambas terminarem
  res.json({ ultimoResultado }); // pode mostrar resultado de 'jo' em vez de 'joa'!
});

// TODO: implementar buscarComProtecao(query) usando AbortController

app.listen(3000);
