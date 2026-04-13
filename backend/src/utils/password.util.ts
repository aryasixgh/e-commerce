import bcrpyt from "bcrypt";

async function hashPassword(plain: string): Promise<string> {
  return await bcrpyt.hash(plain, 12);
}

async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrpyt.compare(plain, hash);
}

export { hashPassword, verifyPassword };
