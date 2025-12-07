import app from "../index.js";
import { initDb } from "../database.js";

// Initialize database on cold start
initDb().catch(console.error);

export default app;
