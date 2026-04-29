import { channel } from "../config/rabbitmq.js";

await channel.assertExchange("orders", "fanout", {
  durable: true,
});

await channel.assertQueue("orders", {
  durable: true,
});

await channel.bindQueue("orders", "orders", "");

channel.consume("orders", (msg) => {
  if (msg) {
    console.log(msg.content.toString());
    console.log("Orders Consumer");

    channel.ack(msg);
  }
});
