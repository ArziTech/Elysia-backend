import { prisma } from '@/utils/prisma'
import { status } from "elysia";

export const ArticleService = {
  list: () =>
    prisma.article.findMany({ include: { author: true } }),

  create: async (userId: number, data: any) =>
    prisma.article.create({
      data: { ...data, authorId: userId }
    }),

  get: async (id: number) => {
    const article = await prisma.article.findUnique({
      where: { id },
      include: { author: true }
    });

    if (!article) throw status(404, "Article not found");
    return article;
  },

  update: (id: number, data: any) =>
    prisma.article.update({ where: { id }, data }),

  delete: (id: number) =>
    prisma.article.delete({ where: { id } })
};
