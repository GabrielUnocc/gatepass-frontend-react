# 🎫 GatePass - Frontend

Este é o front-end do sistema **GatePass**, uma plataforma moderna para compra e venda de ingressos, gerenciamento de eventos e seleção interativa de assentos.

O projeto foi desenvolvido utilizando **React** com **Vite** para alta performance e **Tailwind CSS** para estilização responsiva.

## 🚀 Funcionalidades

O sistema conta com diversas interfaces funcionais e simuladas:

- **Vitrine de Eventos:** Listagem pública de eventos com filtros de busca.
- **Carrinho de Compras:** Adição/remoção de itens e cálculo de subtotal.
- **Checkout:** Simulação de pagamento (Cartão, PIX, Boleto).
- **Mapa de Assentos (SeatMap):** Seleção interativa de lugares com temporizador de reserva (frontend-only).
- **Área do Usuário:** Login, Cadastro (Cliente/Vendedor), Edição de Perfil e Histórico de Compras.
- **Geração de Ingressos:** Visualização e simulação de download de PDF do ingresso.

## 🛠️ Tecnologias Utilizadas

- **ReactJS** (Biblioteca principal)
- **Vite** (Build tool rápida)
- **Tailwind CSS v3** (Estilização utilitária)
- **React Router Dom** (Navegação entre páginas)
- **JavaScript (ES6+)**

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
- [Node.js](https://nodejs.org/en/) (Versão 18 ou superior recomendada)
- [Git](https://git-scm.com/)

## 🔧 Como Rodar o Projeto

Siga os passos abaixo para baixar e executar a aplicação localmente:

### 1. Clone o repositório
Abra o terminal e rode:

```
git clone [https://github.com/GabrielUnocc/gatepass-frontend-react.git](https://github.com/GabrielUnocc/gatepass-frontend-react.git)
```

### 2. Entre na pasta do projeto
```

cd gatepass-frontend-react
(Nota: Verifique se o nome da pasta é exatamente este. Se você renomeou localmente, acesse a pasta correta).
```
### 3. Instale as dependências
Este comando vai baixar o React, Tailwind e todas as bibliotecas necessárias:
```
npm install
```
### 4. Execute o projeto
Inicie o servidor de desenvolvimento:

```
npm run dev
O terminal irá mostrar um link local (geralmente http://localhost:5173/). Basta clicar nele ou abrir no seu navegador.
```

📂 Estrutura do Projeto
src/
  ├── components/      # Todos os componentes das telas (Login, Checkout, Mapas, etc)
  ├── services/        # Simulação de chamadas API (Mocks)
  ├── styles/          # Configurações globais de CSS
  ├── App.jsx          # Configuração das Rotas e Menu Principal
  └── main.jsx         # Ponto de entrada da aplicação
  
🎨 Layout e Estilização
O projeto utiliza Tailwind CSS. Caso queira editar as cores ou estilos, as classes utilitárias estão aplicadas diretamente nos arquivos .jsx dentro da pasta components.

Desenvolvido por GabrielUnocc


---

### Como enviar essa atualização para o GitHub

Depois de salvar o arquivo `README.md` no seu computador, você precisa enviar essa alteração para a nuvem. No terminal do Ubuntu, faça o seguinte:

1.  **Adicione o arquivo:**
    ```bash
    git add README.md
    ```

2.  **Salve a alteração (Commit):**
    ```bash
    git commit -m "Docs: Adiciona documentação de instalação no README"
    ```

3.  **Envie para o GitHub:**
    ```bash
    git push origin main
    ```

Agora, se você entrar no link do seu repositório no GitHub, verá essa documentação bonita logo na página inicial!
