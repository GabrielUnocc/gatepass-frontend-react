import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Importação dos seus componentes
import CadastroCliente from "./components/CadastroCliente";
import CadastroVendedor from "./components/CadastroVendedor";
import Checkout from "./components/Checkout";
import EditarPerfil from "./components/EditarPerfil";
import ExcluirPerfil from "./components/ExcluirPerfil";
import GerarPDF from "./components/GerarPDF"; // Atenção: verifique se o nome do arquivo é GerarPDF.jsx ou GerarIngressoPDF
import GerenciarAssentos from "./components/GerenciarAssentos";
import ListarUsuarios from "./components/ListarUsuario";
import LoginUsuario from "./components/LoginUsuario";
import MinhasCompras from "./components/MinhasCompras";
import SeatMap from "./components/SeatMap";
import VerCarrinho from "./components/VerCarrinho";
import VitrinePublica from "./components/VitrinePublica";

// Página inicial simples com Menu
function Home() {
  const menuStyle = { padding: "20px", fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto" };
  const listStyle = { listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" };
  const linkStyle = { display: "block", padding: "15px", backgroundColor: "#f3f4f6", textDecoration: "none", color: "#1f2937", borderRadius: "8px", border: "1px solid #e5e7eb", fontWeight: "bold" };

  return (
    <div style={menuStyle}>
      <h1 style={{textAlign: 'center', color: '#2563eb'}}>GatePass - Mapa do Site</h1>
      <p style={{textAlign: 'center', marginBottom: '30px'}}>Selecione uma tela para visualizar:</p>
      
      <ul style={listStyle}>
        <li><Link style={linkStyle} to="/vitrine">🏠 Vitrine Pública</Link></li>
        <li><Link style={linkStyle} to="/login">🔑 Login Usuário</Link></li>
        <li><Link style={linkStyle} to="/cadastro-cliente">👤 Cadastro Cliente</Link></li>
        <li><Link style={linkStyle} to="/cadastro-vendedor">💼 Cadastro Vendedor</Link></li>
        <li><Link style={linkStyle} to="/carrinho">🛒 Ver Carrinho</Link></li>
        <li><Link style={linkStyle} to="/checkout">💳 Checkout</Link></li>
        <li><Link style={linkStyle} to="/minhas-compras">🛍️ Minhas Compras</Link></li>
        <li><Link style={linkStyle} to="/gerar-ingresso/123">📄 Gerar PDF (Demo)</Link></li>
        <li><Link style={linkStyle} to="/editar-perfil">✏️ Editar Perfil</Link></li>
        <li><Link style={linkStyle} to="/excluir-perfil">⚠️ Excluir Conta</Link></li>
        <li><Link style={linkStyle} to="/gerenciar-assentos">💺 Gerenciar Assentos (Básico)</Link></li>
        <li><Link style={linkStyle} to="/seat-map">🏟️ Seat Map (Avançado)</Link></li>
        <li><Link style={linkStyle} to="/listar-usuarios">📋 Listar Usuários (Admin)</Link></li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Rotas para os seus arquivos */}
        <Route path="/cadastro-cliente" element={<CadastroCliente />} />
        <Route path="/cadastro-vendedor" element={<CadastroVendedor />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/editar-perfil" element={<EditarPerfil />} />
        <Route path="/excluir-perfil" element={<ExcluirPerfil />} />
        <Route path="/gerar-ingresso/:id_compra" element={<GerarPDF />} />
        <Route path="/gerenciar-assentos" element={<GerenciarAssentos />} />
        <Route path="/listar-usuarios" element={<ListarUsuarios />} />
        <Route path="/login" element={<LoginUsuario />} />
        <Route path="/login-cliente" element={<LoginUsuario />} /> {/* Redirecionamento simples */}
        <Route path="/minhas-compras" element={<MinhasCompras />} />
        <Route path="/seat-map" element={<SeatMap />} />
        <Route path="/carrinho" element={<VerCarrinho />} />
        <Route path="/vitrine" element={<VitrinePublica />} />
      </Routes>
    </BrowserRouter>
  );
}
