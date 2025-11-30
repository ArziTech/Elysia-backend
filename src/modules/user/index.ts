import { Elysia } from "elysia";
import { UserService } from "./service";
import { UserModel } from "./model";

export const user = new Elysia({ prefix: "/users" })
  .get("/", () => UserService.list())

  .get("/:id", ({ params }) => UserService.get(Number(params.id)))

  // Create new user
  .post("/", ({ body }) => UserService.create(body), {
    body: UserModel.create
  })

  .put("/:id", ({ params, body }) =>
    UserService.update(Number(params.id), body),
    { body: UserModel.update }
  )

  .delete("/:id", ({ params }) =>
    UserService.delete(Number(params.id))
  );
