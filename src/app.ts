import express, { type Express, type Request, type Response } from "express";
import globalErrorHandler from "./middleware/error.middleware";
import notFound from "./middleware/notFound";

const app: Express = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route.",
    author: "Aseel Rahman",
  });
});

// 404 Error handler
app.use(notFound);

// Error handler: keep always in the end of all routes!
app.use(globalErrorHandler);

export default app;
