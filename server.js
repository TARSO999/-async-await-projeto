// ============================================================
// SERVIDOR EXPRESS COM ROTAS DE EXEMPLO
// ============================================================

const express = require('express');
const app = express();

// Middleware para JSON e arquivos estáticos
app.use(express.json());
app.use(express.static('public'));

// ============================================================
// FUNÇÕES AUXILIARES
// ============================================================

// Simula uma pausa assíncrona
function pausar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Simula busca de informações
async function buscarInfo(tema) {
  await pausar(800); // simula tempo de resposta
  return (
    `Resultado sobre "${tema}": ` +
    `acesse https://developer.mozilla.org/${tema} ` +
    `ou https://nodejs.org para mais detalhes. ` +
    `Contato: suporte@${tema.toLowerCase()}.com`
  );
}

// ============================================================
// ROTA 1 — Busca assíncrona
// ============================================================

app.get('/api/buscar/:tema', async (req, res) => {
  try {
    const resultado = await buscarInfo(req.params.tema);
    res.json({ sucesso: true, texto: resultado });
  } catch (erro) {
    res.status(500).json({ sucesso: false, erro: erro.message });
  }
});

// ============================================================
// ROTA 2 — Extrair links de um texto
// ============================================================

app.post('/api/links', (req, res) => {
  const { texto } = req.body;

  if (!texto || typeof texto !== 'string') {
    return res.status(400).json({ erro: 'Envie um campo "texto" válido' });
  }

  // Regex melhorada para links
  const regex = /https?:\/\/[^\s<>"']+/g;
  const links = texto.match(regex) || [];

  res.json({ total: links.length, links });
});

// ============================================================
// ROTA 3 — Extrair e-mails de um texto
// ============================================================

app.post('/api/emails', (req, res) => {
  const { texto } = req.body;

  if (!texto || typeof texto !== 'string') {
    return res.status(400).json({ erro: 'Envie um campo "texto" válido' });
  }

  const regex = /([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const emails = [];

  for (const match of texto.matchAll(regex)) {
    emails.push({
      completo: match[0],
      usuario: match[1],
      dominio: match[2]
    });
  }

  res.json({ total: emails.length, emails });
});

// ============================================================
// ROTA 4 — Validar formato de e-mail
// ============================================================

app.get('/api/validar', (req, res) => {
  const { email } = req.query;

  if (!email) return res.status(400).json({ erro: 'Parâmetro "email" obrigatório' });

  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const valido = regex.test(email.trim());

  res.json({ email, valido });
});

// ============================================================
// INICIALIZAÇÃO DO SERVIDOR
// ============================================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n✅ Servidor rodando em: http://localhost:${PORT}\n`);
});