# Projeto CRUD Minimalista (Node + Express + EJS + MySQL)

Projeto simples com autenticação por sessão e CRUD de usuários. Telas: login/cadastro, dashboard (lista de usuários) e meu perfil (editar e excluir conta).

## Requisitos
- Node 18+
- MySQL 8+

## Configuração
1. Instale dependências:
```bash
npm install
```
2. Copie `env.example` para `.env` e ajuste as variáveis:
```bash
cp env.example .env
```
3. Crie o banco e a tabela executando `schema.sql` no MySQL (use seu cliente favorito).

## Rodando em desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000`.

## Fluxo do usuário
- Cadastro: `/register`
- Login: `/login`
- Dashboard (protegido): `/users`
- Meu perfil (protegido): `/users/me`

## Notas
- Senhas são armazenadas com `bcrypt`.
- Sessões via `express-session` (ajuste `SESSION_SECRET` no `.env`).
- Estilo minimalista em `src/public/css/styles.css` e avatar padrão em `src/public/img/avatar.png`.
