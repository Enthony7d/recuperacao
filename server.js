const express = require(`express`); 
const fs = require('fs'); 
const app = express();
const PORT = 8081;

const ITENS_POR_PAGINA = 10;

// função que retorna os produtos da página 
function paginar(produtos, pagina) {
  const inicio = (pagina - 1) * ITENS_POR_PAGINA; 
  const fim = inicio + ITENS_POR_PAGINA; 
  return produtos.slice(inicio, fim); 
}


app.get('/produtos/:pagina', (req, res) => {
  try {
    const pagina = parseInt(req.params.pagina);
    if (isNaN(pagina) || pagina < 1) {
      return res.status(400).json({ mensagem: 'Número de página inválido' });
    }

    const data = fs.readFileSync('produtos.json', 'utf-8'); 
    const produtos = JSON.parse(data); 

    const paginaProdutos = paginar(produtos, pagina); 

    if (paginaProdutos.length === 0) {
      return res.status(404).json({ mensagem: 'Página não encontrada' });
    }

    res.json({
      pagina,
      totalProdutos: produtos.length,
      produtos: paginaProdutos
    });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao ler o arquivo de produtos' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});