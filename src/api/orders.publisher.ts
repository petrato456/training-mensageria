import { channel } from "../config/rabbitmq.js";

export interface PublisherOrderProps {
  orderId: string;
  userId: string;
  publisherId: string;
}

export class PublisherOrder {
  constructor(private props: PublisherOrderProps) {}

  async execute(props: PublisherOrderProps) {
    await channel.assertExchange("orders", "fanout", {
      durable: true,
    });

    channel.publish("orders", "", Buffer.from(JSON.stringify(props)), {
      persistent: true,
    });
  }
}
