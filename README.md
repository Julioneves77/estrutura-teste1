# Projeto Teste Certidão

Projeto de teste seguindo a arquitetura definida no PROMPT-MESTRE.md.

## Estrutura do Projeto

```
PROJETO TESTE CERTIDAO/
├── frontend/          # Interface e telas
├── backend/           # API, rotas e lógica
├── database/          # Scripts de integração com bancos
├── integracoes/       # Integrações externas (Pagar.me, WhatsApp, etc)
├── utils/             # Funções auxiliares
└── docs/              # Instruções do projeto
```

## Como Rodar o Projeto

### Backend

1. Entre na pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

### Testar a API

Acesse a rota de status:
```bash
curl http://localhost:3000/status
```

Resposta esperada:
```json
{ "ok": true }
```

### Frontend

Abra o arquivo `frontend/index.html` diretamente no navegador ou use um servidor local.

## Tecnologias

- **Backend**: Node.js + Express
- **Frontend**: HTML simples

