# My Docker Microservices Homework 🐳

This is my submission for the Cloud Native Computing course. It contains two containerized microservices.

## 1. Next.js Frontend
Running on Port 3000 (mapped to 4000).

![Frontend Screenshot](./screenshots/frontend-proof.png)

## 2. Node.js API
Running on Port 4000 (mapped to 5000).

![API Screenshot](./screenshots/api-proof.png)

## How to Run

1. Clone the repo
2. Run `docker build -t frontend ./my-docker-nextjs`
3. Run `docker build -t api ./my-docker-api`