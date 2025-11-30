import { Elysia } from "elysia";
import { ArticleService } from "./service";
import { ArticleModel } from "./model";

export const article = new Elysia({ prefix: "/articles" })
  .get("/", () => ArticleService.list())

  .get("/:id", ({ params }) =>
    ArticleService.get(Number(params.id))
  )

  .post("/", ({ user, body }) =>
    ArticleService.create(user.id, body),
    { auth: true, body: ArticleModel.create }
  )

  .put("/:id", ({ params, body }) =>
    ArticleService.update(Number(params.id), body)
  )

  .delete("/:id", ({ params }) =>
    ArticleService.delete(Number(params.id))
  );
