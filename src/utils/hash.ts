export const hash = async (password: string) =>
  await Bun.password.hash(password);

export const verify = async (password: string, hash: string) =>
  await Bun.password.verify(password, hash);
