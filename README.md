# Training Mensagering

Projeto de estudo com Node.js, Fastify, TypeScript e RabbitMQ para entender publicacao e consumo de mensagens usando filas, exchanges e consumers.

## Stack

- Node.js
- TypeScript
- Fastify
- RabbitMQ
- amqplib
- tsx

## Objetivo

Este projeto simula um fluxo simples de eventos de pedidos.

A API recebe uma requisicao HTTP, publica um evento no RabbitMQ e consumers separados processam esse evento de forma assincrona.

Fluxo atual:

```txt
POST /publisher
  -> PublisherOrder
  -> exchange "orders" tipo fanout
  -> fila "orders"
  -> fila "inventory"
  -> consumers processam a mensagem
```

Como o exchange usado e do tipo `fanout`, todos os consumers conectados por filas diferentes recebem uma copia da mesma mensagem.

## Estrutura

```txt
src/
  api/
    server.ts
    orders.publisher.ts
    publisher.ts

  config/
    rabbitmq.ts

  consumers/
    orders.ts
    inventory.ts
    email.ts
```

## Como rodar

Instale as dependencias:

```bash
npm install
```

Suba o RabbitMQ localmente. A aplicacao espera a conexao em:

```txt
amqp://localhost:5672
```

O painel web do RabbitMQ normalmente fica em:

```txt
http://localhost:15672
```

## Rodando a API

Em um terminal:

```bash
npm run dev
```

A API sobe por padrao em:

```txt
http://localhost:3333
```

Rota de health check:

```txt
GET /health
```

## Rodando os consumers

Em outro terminal, rode o consumer de pedidos:

```bash
npx tsx src/consumers/orders.ts
```

Em outro terminal, rode o consumer de estoque:

```bash
npx tsx src/consumers/inventory.ts
```

Cada consumer fica escutando sua propria fila:

```txt
orders.ts    -> fila "orders"
inventory.ts -> fila "inventory"
```

As duas filas estao ligadas ao exchange `orders`.

## Publicando uma mensagem

Com a API e os consumers rodando, envie uma requisicao:

```bash
curl -X POST http://localhost:3333/publisher ^
  -H "Content-Type: application/json" ^
  -d "{\"orderId\":\"order-1\",\"userId\":\"user-1\",\"publisherId\":\"api-1\"}"
```

O evento sera publicado no exchange `orders` e deve aparecer nos dois consumers:

```txt
Orders Consumer
Inventory Consumer
```

## Conceitos estudados

### Queue

Fila onde as mensagens ficam armazenadas ate algum consumer processar.

### Exchange

Roteador de mensagens. Recebe mensagens do publisher e envia para uma ou mais filas.

### Fanout exchange

Tipo de exchange que envia a mesma mensagem para todas as filas vinculadas.

### Consumer

Processo que escuta uma fila e executa alguma acao quando recebe uma mensagem.

### Ack

Confirmacao enviada pelo consumer ao RabbitMQ dizendo que a mensagem foi processada com sucesso.

```ts
channel.ack(msg);
```

Sem `ack`, a mensagem pode ficar pendente como `unacked`.

## Scripts

```bash
npm run dev
```

Roda a API em modo desenvolvimento.

```bash
npm run build
```

Compila o TypeScript para a pasta `dist`.

```bash
npm start
```

Executa a versao compilada.

## Observacao

Este projeto e focado em estudo. Em um sistema real, seria importante adicionar validacao de payload, tratamento de erros, retries, dead-letter queues, logs estruturados e separacao mais clara por dominio ou microservico.
