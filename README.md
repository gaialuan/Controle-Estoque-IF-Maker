# Controle de Estoque do Laboratório — IF Maker

Sistema web desenvolvido para o gerenciamento de materiais e equipamentos do laboratório IF Maker, como parte da disciplina de Desenvolvimento de Aplicações Web do Instituto Federal do Pará (IFPA).

## Integrantes

- Marcos Luan Gaia Nascimento
- Josiel Mateus Lima Nabica
- Danielly Gaia da Costa
- Klyssia de Cássia da Silva
- Eloise Daniellen Xavier Valente

## Tecnologias utilizadas

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- PostgreSQL
- Flyway
- Maven
- Lombok

### Frontend
- Angular
- TypeScript
- HTML
- CSS

## Entidades do sistema

### Item

Representa os materiais e equipamentos cadastrados no estoque.

Atributos:
- `id`: identificador do item.
- `nome`: nome do material ou equipamento.
- `categoria`: categoria do item.
- `quantidadeDisponivel`: quantidade disponível no estoque.
- `quantidadeMinima`: quantidade mínima desejada.
- `localizacao`: local onde o item está armazenado.

### Movimentação

Representa as entradas e saídas de materiais do estoque.

Atributos:
- `id`: identificador da movimentação.
- `item`: item relacionado à movimentação.
- `tipo`: tipo da movimentação (`ENTRADA` ou `SAIDA`).
- `quantidade`: quantidade movimentada.
- `data`: data da movimentação.
- `responsavel`: pessoa responsável pela movimentação.

## Funcionalidades

- Listagem dos itens cadastrados.
- Cadastro, edição e exclusão de itens.
- Identificação visual de itens abaixo da quantidade mínima.
- Registro de entradas e saídas de materiais.
- Atualização automática da quantidade em estoque.
- Consulta do histórico de movimentações.
- Edição e exclusão de movimentações.
- Filtros e indicadores de estoque e movimentações.

## Banco de dados

O sistema utiliza PostgreSQL para armazenar os dados.

O Flyway é responsável pelas migrações versionadas do banco de dados, criando as tabelas e inserindo dados de exemplo.

O Hibernate utiliza a configuração `ddl-auto=validate` para verificar a estrutura das tabelas.

**Nome do banco de dados:** `lojaapi`.

## Autenticação da API

A API utiliza autenticação HTTP Basic para proteger operações como cadastro, edição e exclusão.

As consultas GET são públicas.

**Credenciais de acesso à API:**

- **Usuário:** `admin`
- **Senha:** `ifpa2026`

Essas credenciais são utilizadas pelo frontend para realizar operações protegidas na API.

## Como executar o projeto

### 1. Pré-requisitos

Instale os seguintes programas:

- JDK 21.
- PostgreSQL.
- Node.js e npm.
- Angular CLI.
- IntelliJ IDEA ou outra IDE compatível com Java.
- Visual Studio Code (recomendado para o frontend).

### 2. Clonar o repositório

No terminal, execute:

```bash
git clone https://github.com/gaialuan/Controle-Estoque-IF-Maker.git
```

Entre na pasta do projeto:

```bash
cd Controle-Estoque-IF-Maker
```

### 3. Configurar o banco de dados

No PostgreSQL, crie um banco de dados chamado:

```sql
CREATE DATABASE lojaapi;
```

No backend, abra o arquivo:

`backend/src/main/resources/application.properties`

Configure os dados de conexão com seu PostgreSQL:

```properties
spring.application.name=lojaapi

spring.datasource.url=jdbc:postgresql://localhost:5432/lojaapi
spring.datasource.username=postgres
spring.datasource.password=Luangaia77

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true

server.port=8080

spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
```

Configure a variável de ambiente `DB_PASSWORD` com a senha do usuário PostgreSQL antes de iniciar o backend.

Não publique senhas do banco de dados ou outras credenciais pessoais no GitHub.

O Flyway executará automaticamente as migrações ao iniciar o backend.

### 4. Executar o backend

Entre na pasta do backend:

```bash
cd backend
```

No Windows PowerShell, execute:

```powershell
.\mvnw.cmd spring-boot:run
```

Também é possível abrir a pasta `backend` no IntelliJ IDEA e executar a classe principal do Spring Boot.

A API estará disponível em:

`http://localhost:8080`

### 5. Executar o frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação Angular:

```bash
npm start
```

Por padrão, o Angular estará disponível em:

`http://localhost:4200`

Caso a porta esteja ocupada, o Angular poderá solicitar a utilização de outra porta. Nesse caso, utilize o endereço apresentado no terminal e verifique se ele está permitido nas configurações de CORS do backend.

**Importante:** mantenha o backend e o frontend em execução para utilizar o sistema corretamente.

## Endpoints da API

### Itens

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/itens` | Listar itens |
| GET | `/itens/{id}` | Buscar item por ID |
| POST | `/itens` | Cadastrar item |
| PUT | `/itens/{id}` | Editar item |
| DELETE | `/itens/{id}` | Excluir item |

### Movimentações

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/movimentacoes` | Listar movimentações |
| GET | `/movimentacoes/{id}` | Buscar movimentação por ID |
| POST | `/movimentacoes` | Registrar movimentação |
| PUT | `/movimentacoes/{id}` | Editar movimentação |
| DELETE | `/movimentacoes/{id}` | Excluir movimentação |

## Organização do projeto

O sistema está dividido em duas aplicações:

- **Frontend:** aplicação Angular responsável pela interface e interação com o usuário.
- **Backend:** API Spring Boot responsável pelas regras de negócio, autenticação e comunicação com o banco de dados PostgreSQL.

## Informações acadêmicas

- **Instituição:** Instituto Federal do Pará (IFPA).
- **Curso:** Técnico em Informática Integrado.
- **Disciplina:** Desenvolvimento de Aplicações Web.
- **Projeto:** Controle de Estoque do Laboratório IF Maker.
- **Ano:** 2026.
