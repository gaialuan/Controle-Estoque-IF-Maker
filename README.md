*# Controle de Estoque do Laboratório — IF Maker*



*Sistema web desenvolvido para o gerenciamento de materiais e equipamentos do laboratório IF Maker, como parte da disciplina de Desenvolvimento de Aplicações Web do Instituto Federal do Pará (IFPA).*



*## Integrantes*



*- Marcos Luan Gaia Nascimento*

*- Josiel Mateus Lima Nabica*

*- Danielly Gaia da Costa*

*- Klyssia de Cássia da Silva*

*- Eloise Daniellen Xavier Valente*



*## Tecnologias utilizadas*



*### Backend*

*- Java 21*

*- Spring Boot*

*- Spring Data JPA*

*- Spring Security*

*- PostgreSQL*

*- Flyway*

*- Maven*

*- Lombok*



*### Frontend*

*- Angular*

*- TypeScript*

*- HTML*

*- CSS*



*## Entidades do sistema*



*### Item*



*Representa os materiais e equipamentos cadastrados no estoque.*



*Atributos:*

*- `id`: identificador do item.*

*- `nome`: nome do material ou equipamento.*

*- `categoria`: categoria do item.*

*- `quantidadeDisponivel`: quantidade disponível no estoque.*

*- `quantidadeMinima`: quantidade mínima desejada.*

*- `localizacao`: local onde o item está armazenado.*



*### Movimentação*



*Representa as entradas e saídas de materiais do estoque.*



*Atributos:*

*- `id`: identificador da movimentação.*

*- `item`: item relacionado à movimentação.*

*- `tipo`: tipo da movimentação (ENTRADA ou SAIDA).*

*- `quantidade`: quantidade movimentada.*

*- `data`: data da movimentação.*

*- `responsavel`: pessoa responsável pela movimentação.*



*## Funcionalidades*



*- Listagem dos itens cadastrados.*

*- Cadastro, edição e exclusão de itens.*

*- Identificação visual de itens abaixo da quantidade mínima.*

*- Registro de entradas e saídas de materiais.*

*- Atualização automática da quantidade em estoque.*

*- Consulta do histórico de movimentações.*

*- Edição e exclusão de movimentações.*

*- Filtros e indicadores de estoque e movimentações.*



*## Banco de dados*



*O sistema utiliza PostgreSQL para armazenar os dados.*



*O Flyway é responsável pelas migrações versionadas do banco de dados, criando as tabelas e inserindo dados de exemplo.*



*O Hibernate utiliza a configuração `ddl-auto=validate` para verificar a estrutura das tabelas.*



*Nome do banco de dados: `lojaapi`.*



*## Autenticação da API*



*A API utiliza autenticação HTTP Basic para operações de cadastro, edição e exclusão.*



*Credenciais de demonstração:*



*- \*\*Usuário:\*\* `admin`*

*- \*\*Senha:\*\* `MakerLab2026!`*



*As consultas GET são públicas.*



*## Como executar o projeto*



*### 1. Pré-requisitos*



*Instale os seguintes programas:*



*- JDK 21.*

*- PostgreSQL.*

*- Node.js e npm.*

*- Angular CLI.*

*- IntelliJ IDEA ou outra IDE compatível com Java.*

*- Visual Studio Code (recomendado para o frontend).*



*### 2. Configurar o banco de dados*



*No PostgreSQL, crie um banco de dados chamado:*



*```sql*

*CREATE DATABASE lojaapi;*

*```*



*No backend, abra o arquivo `src/main/resources/application.properties` e configure os dados de conexão:*



*```properties*

*spring.datasource.url=jdbc:postgresql://localhost:5432/lojaapi*

*spring.datasource.username=postgres*

*spring.datasource.password=SUA\_SENHA*



*spring.jpa.hibernate.ddl-auto=validate*

*spring.jpa.show-sql=true*



*spring.flyway.enabled=true*

*spring.flyway.locations=classpath:db/migration*



*server.port=8080*

*```*



*Substitua `SUA\_SENHA` pela senha configurada no PostgreSQL.*



*O Flyway executará automaticamente as migrações ao iniciar o backend.*



*### 3. Executar o backend*



*A pasta do backend está localizada em:*



*`C:\\Users\\leaok\\Downloads\\Controle-Estoque-IF-Maker\\backend`*



*Abra essa pasta no IntelliJ IDEA.*



*Execute a classe principal do Spring Boot ou utilize o terminal:*



*```powershell*

*.\\mvnw.cmd spring-boot:run*

*```*



*A API estará disponível em:*



*`http://localhost:8080`*



*### 4. Executar o frontend*



*A pasta do frontend está localizada em:*



*`C:\\Users\\leaok\\Downloads\\Controle-Estoque-IF-Maker\\frontend`*



*Abra essa pasta no Visual Studio Code.*



*No terminal, execute:*



*```powershell*

*npm.cmd install*

*```*



*Depois, inicie o Angular:*



*```powershell*

*npm.cmd start*

*```*



*O sistema estará disponível em:*



*`http://localhost:4200`*



*\*\*Importante:\*\* mantenha o backend e o frontend em execução para utilizar o sistema corretamente.*



*## Endpoints da API*



*### Itens*



*| Método | Endpoint | Descrição |*

*|---|---|---|*

*| GET | `/itens` | Listar itens |*

*| GET | `/itens/{id}` | Buscar item por ID |*

*| POST | `/itens` | Cadastrar item |*

*| PUT | `/itens/{id}` | Editar item |*

*| DELETE | `/itens/{id}` | Excluir item |*



*### Movimentações*



*| Método | Endpoint | Descrição |*

*|---|---|---|*

*| GET | `/movimentacoes` | Listar movimentações |*

*| GET | `/movimentacoes/{id}` | Buscar movimentação por ID |*

*| POST | `/movimentacoes` | Registrar movimentação |*

*| PUT | `/movimentacoes/{id}` | Editar movimentação |*

*| DELETE | `/movimentacoes/{id}` | Excluir movimentação |*



*## Organização do projeto*



*O sistema está dividido em duas aplicações:*



*- \*\*Frontend:\*\* aplicação Angular responsável pela interface e interação com o usuário.*

*- \*\*Backend:\*\* API Spring Boot responsável pelas regras de negócio, autenticação e comunicação com o banco de dados PostgreSQL.*



*## Informações acadêmicas*



*- \*\*Instituição:\*\* Instituto Federal do Pará (IFPA).*

*- \*\*Curso:\*\* Técnico em Informática Integrado.*

*- \*\*Disciplina:\*\* Desenvolvimento de Aplicações Web.*

*- \*\*Projeto:\*\* Controle de Estoque do Laboratório IF Maker.*

*- \*\*Ano:\*\* 2026.*

