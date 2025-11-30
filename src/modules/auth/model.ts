import { t } from "elysia";

export const AuthModel = {
  register: t.Object({
    email: t.String(),
    name: t.String(),
    password: t.String(),
  }),

  login: t.Object({
    email: t.String(),
    password: t.String(),
  })
};
