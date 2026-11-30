# Mini-Projet DevOps (2026/2027) - Conteneurisation avec Docker Compose

Application Web full-stack conteneurisee composee de trois services :
- Frontend : React + Vite (port 5173)
- Backend : API REST Node.js / Express avec operations CRUD completes (port 4000)
- Base de donnees : PostgreSQL 16 Alpine avec persistance via volume Docker (pgdata)

## Demarrage rapide
cp .env.example .env
docker compose up -d --build

## Arret
docker compose down
