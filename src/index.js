import { Hono } from "hono";
import { handle } from "hono/aws-lambda";

const app = new Hono();

const getDateString = () => {
  return new Date().toDateString();
};

app.get("/api/200/text", async (c) => {
  return c.text(`200 OK - ${getDateString()}`);
});

app.get("/api/200/html", async (c) => {
  return c.html(
    `<html><body><h1>200 OK - ${getDateString()}</h1></body></html>`,
  );
});

app.get("/api/200/json", async (c) => {
  return c.json({ message: `200 OK - ${getDateString()}` });
});

export const handler = handle(app);
