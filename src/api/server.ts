import Fastify from "fastify";
import { PublisherEmail, PublisherEmailProps } from "./publisher.js";
import { PublisherOrder, PublisherOrderProps } from "./orders.publisher.js";

const server = Fastify({
  // logger: true,
});

server.get("/health", async () => {
  return { status: "ok" };
});

server.post("/publisher", async (request, reply) => {
  const publisher = new PublisherOrder(request.body as PublisherOrderProps);
  await publisher.execute(request.body as PublisherOrderProps);

  return { status: "ok" };
});

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3333;

    await server.listen({
      port,
      host: "0.0.0.0",
    });
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};

start();
