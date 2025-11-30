import { Elysia } from "elysia";
import { AuthService } from "./service";
import { AuthModel } from "./model";

export const auth = new Elysia({ prefix: "/auth" })
  .post("/register", async ({ body, cookie }) => {
    const result = await AuthService.register(body);
    cookie.token.value = result.token;
    cookie.token.httpOnly = true;

    return result;
  }, { body: AuthModel.register })

  .post("/login", async ({ body, cookie }) => {
    const result = await AuthService.login(body);
    cookie.token.value = result.token;
    cookie.token.httpOnly = true;

    return result;
  }, { body: AuthModel.login });
