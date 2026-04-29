import { channel } from "../config/rabbitmq.js";

export interface PublisherEmailProps {
  emailId: string;
  userId: string;
  publisherId: string;
}
export class PublisherEmail {
  constructor(private props: PublisherEmailProps) {}

  async execute(props: PublisherEmailProps) {
    await channel.assertQueue("email", {
      durable: true,
    });

    channel.sendToQueue("email", Buffer.from(JSON.stringify(props)));
  }
}
