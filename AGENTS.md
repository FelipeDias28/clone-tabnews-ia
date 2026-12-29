# clone-tabnews-ia

Site em Next.js (App Router).

## Comandos

- `npm run dev`: servidor de desenvolvimento em `http://localhost:3000`.
- `npm run build`: build de produção.
- `npm start`: serve o build de produção.

## Convenções

- Manter o mínimo de código possível.
- Seguir as convenções modernas do Next.js (App Router, pasta `app/`).
- Repositório: `FelipeDias28/clone-tabnews-ia`, branch principal `main`.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade (sem mocks).
- Seguir o GitHub Flow: criar a branch a partir da `main` atualizada (`git switch main && git pull`), abrir um PR e fazer o merge na `main`. Nunca commitar direto na `main`.
- Depois do merge, apagar a branch local e a remota.
