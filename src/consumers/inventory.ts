import { channel } from "../config/rabbitmq.js";

await channel.assertExchange("orders", "fanout", {
  durable: true,
});

await channel.assertQueue("inventory", {
  durable: true,
});

await channel.bindQueue("inventory", "orders", "");

channel.consume("inventory", (msg) => {
  if (msg) {
    console.log(msg.content.toString());
    console.log("Inventory Consumer");

    channel.ack(msg);
  }
});
