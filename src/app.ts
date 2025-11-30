import { Elysia } from "elysia";
import { auth } from "./modules/auth";
// import { authGuard } from "./modules/auth/guard";
import { user } from "./modules/user";
import { article } from "./modules/article";

export const app = new Elysia()
  .get('/', 'Halo from elysia')
  // .use(authGuard)
  .use(auth)
  .use(user)
  .use(article);
