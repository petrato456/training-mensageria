import Fastify from "fastify";
const server = Fastify({
    logger: true
});
server.get("/health", async () => {
    return { status: "ok" };
});
const start = async () => {
    try {
        const port = Number(process.env.PORT) || 3333;
        await server.listen({
            port,
            host: "0.0.0.0"
        });
    }
    catch (error) {
        server.log.error(error);
        process.exit(1);
    }
};
start();
