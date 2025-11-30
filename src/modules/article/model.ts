import { t } from "elysia";

export const ArticleModel = {
  create: t.Object({
    title: t.String(),
    content: t.String()
  })
};
