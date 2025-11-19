// src/services/produtosApi.js
export const listarProdutosPublico = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nome: "Show de Rock", preco: 120, local: "São Paulo", dataEvento: "2024-12-20", imagem: null, descricao: "O melhor do rock.", estoque: 100 },
        { id: 2, nome: "Stand-up Comedy", preco: 80, local: "Rio de Janeiro", dataEvento: "2024-11-15", imagem: null, descricao: "Muitas risadas.", estoque: 50 },
        { id: 3, nome: "Teatro Mágico", preco: 200, local: "Curitiba", dataEvento: "2024-10-30", imagem: null, descricao: "Espetáculo visual.", estoque: 0 }
      ]);
    }, 1000);
  });
};
