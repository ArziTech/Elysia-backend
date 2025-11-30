import { t } from "elysia";

export const UserModel = {
  create: t.Object({
    email: t.String(),
    name: t.String(),
    password: t.String()
  }),

  update: t.Object({
    name: t.String()
  })
};
