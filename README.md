# Registro de Treinos – Projeto Mobile

Aplicativo para registrar treinos de academia: cada **usuário** tem seus **treinos**, e cada treino tem seus **exercícios** (carga, séries e repetições).

Projeto da disciplina Laboratório de Programação (UEL), adaptado do Projeto Web do 3º bimestre.

## Tecnologias
- **Back-end:** Java + Spring Boot, Spring Data JPA/Hibernate, MySQL
- **Front-end:** React Native + Expo, React Navigation, Axios

## Funcionalidades
| | Usuários | Treinos | Exercícios |
|---|---|---|---|
| Cadastro, listagem, edição e exclusão | ✔ | ✔ | ✔ |
| Pesquisa | por nome | por nome do treino | por nome do exercício |
| Ordenação crescente/decrescente | — | por data | por nome |

- Campos obrigatórios marcados com `*`; **Observações** do treino é opcional.
- Mensagens de sucesso e de erro (validação, registro não encontrado, duplicidade) vindas da API.

## Estrutura
```
backend/   API REST (model, repository, service, controller, config, exception)
frontend/  App Expo (screens, components, services, utils, styles)
```

## Como executar

### 1. Banco de dados
Com o MySQL rodando, crie o banco:
```sql
CREATE DATABASE registrotreinos;
```
As tabelas são criadas automaticamente pelo Hibernate (`ddl-auto=update`).

### 2. Back-end
1. Ajuste usuário e senha do MySQL em `backend/src/main/resources/application.properties`.
2. Em `backend/.../Config/CorsConfig.java`, coloque o IP do computador.
3. Rode a classe `RegistroTreinosApplication` (porta **8080**).

### 3. Front-end
1. Descubra o IP do computador (`ipconfig` no Windows) e coloque em `frontend/src/services/api.js`.
2. No terminal:
   ```bash
   cd frontend
   npm install
   npx expo start
   ```
3. Abra o app **Expo Go** no celular (na mesma rede Wi-Fi do computador) e escaneie o QR code.

## Endpoints da API
| Método | Rota |
|---|---|
| GET / POST | `/api/usuarios?busca=` |
| GET / PUT / DELETE | `/api/usuarios/{id}` |
| GET / POST | `/api/usuarios/{usuarioId}/treinos?busca=&direcao=asc\|desc` |
| GET / PUT / DELETE | `/api/usuarios/{usuarioId}/treinos/{id}` |
| GET / POST | `/api/treinos/{treinoId}/itens?busca=&direcao=asc\|desc` |
| GET / PUT / DELETE | `/api/treinos/{treinoId}/itens/{id}` |

## Autores
- Felipe Barreto Lima
- Breno Navarro