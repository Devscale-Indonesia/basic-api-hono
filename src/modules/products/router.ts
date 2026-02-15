import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createProductSchema } from "./schema";

export const productRouter = new Hono()
    .get("/", (c) => {
        return c.json({ message:"get all products" })
    })
    .get("/:id", (c) => {
        return c.json({ message:"get single product" })
    })
    .post("/", zValidator("json", createProductSchema), (c) => {
        const body = c.req.valid("json")
        return c.json({ message:"create product", body })
    })