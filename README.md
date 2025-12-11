Entrega Esperada (versão final, personalizada para o seu projeto)


## ▶️ Como rodar o projeto localmente

1 - Instale as dependências:

npm install


### 2 - Execute o ambiente de desenvolvimento:

npm run dev


### 3 O projeto estará disponível em:

http://localhost:3000





Script para criar o banco ou instruções claras de setup

O projeto utiliza PostgreSQL local e Prisma ORM para gerenciar o banco de dados.


### Siga os passos abaixo para configurar o ambiente corretamente:

1️⃣ Verifique o arquivo .env

### 1 O projeto já está configurado para usar o seguinte banco:

DATABASE_URL="postgresql://postgres:27210304@localhost:5432/biblioteca"

JWT_SECRET="MINHA_CHAVE_SUPER_SECRETA"
NEXT_PUBLIC_JWT_SECRET="MINHA_CHAVE_SUPER_SECRETA"

### 2️⃣ Criar o banco de dados (caso não exista)

Crie o banco executando:

psql -U postgres -c "CREATE DATABASE biblioteca;"


Ou diretamente no PostgreSQL:

CREATE DATABASE biblioteca;

### 3️⃣ Rodar as migrations do Prisma

Após garantir que o banco existe, rode:

npx prisma migrate dev


### Isso irá:

Criar automaticamente as tabelas do projeto (User, Book)

Sincronizar o schema com o banco PostgreSQL