# Plataforma da Justiça — Back-end de testes

Ambiente independente de desenvolvimento e testes. Não liga ao Front-end actual nem ao Supabase existente. Utilizar exclusivamente dados fictícios; não emitir documentos oficiais.

## Stack
- NestJS / TypeScript
- PostgreSQL
- Docker
- Kubernetes local com Minikube
- Helm

## Requisitos
Git, Node.js 20+, Docker, kubectl, Minikube e Helm 3.

## API local
```bash
npm install
cp .env.example .env
npm run start:dev
```
Verificação: GET http://localhost:3000/api/v1/health

## Testes
```bash
npm test
npm run test:e2e
```

## Minikube
```bash
minikube start --driver=docker
eval $(minikube docker-env)
docker build -t justica-api:dev .
helm upgrade --install justica ./helm/justica --namespace justica-test --create-namespace
kubectl -n justica-test get pods
kubectl -n justica-test port-forward svc/justica-api 3000:3000
```

O chart é uma base de laboratório. Antes de qualquer ambiente institucional, rever segredos, TLS, backups, armazenamento, RBAC, políticas de rede, monitorização e alta disponibilidade.
