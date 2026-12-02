import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.use(express.json())

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route.",
    author: "Aseel Rahman",
  });
});

export default app;
