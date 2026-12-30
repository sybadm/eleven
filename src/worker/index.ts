import { Hono } from "hono";

// Define Env interface to satisfy TypeScript bindings
interface Env {}

const app = new Hono<{ Bindings: Env }>();

app.get("/api/", (c) => c.json({ name: "Cloudflare" }));

export default app;
