# agent-studio-sandbox

A tiny Express app for [Agent Studio](../agent-studio)'s agents to practise on.
Demo users only (`alice` / `wonderland`, `bob` / `builder`). Not for real use.

```bash
npm install
npm test     # node --test
npm start    # http://localhost:3000
```

Endpoints: `GET /health`, `POST /login` with JSON `{ "username", "password" }`.

`main` is protected: changes land through pull requests that a person merges.
