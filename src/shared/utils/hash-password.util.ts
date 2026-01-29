import * as bcrypt from 'bcrypt';

export class HashPassword {
  static async hash(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }
  static async cHash(password: string, hashPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashPassword);
  }
}
