import { channel } from "../config/rabbitmq.js";

await channel.assertQueue("email", {
  durable: true,
});

channel.consume("email", (msg) => {
  if (msg) {
    console.log(msg.content.toString());
    channel.ack(msg);
  }
});
