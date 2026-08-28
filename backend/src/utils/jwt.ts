import jwt,{type SignOptions} from "jsonwebtoken";

class JWT {
  private secret: string;

  constructor() {
    if (!process.env.JWT_SECRET) {
      throw new Error(
        "JWT_SECRET is not defined in environment variables"
      );
    }

    this.secret = process.env.JWT_SECRET;
  }

  generateToken(userId: string): string {
    const options:jwt.SignOptions={expiresIn: "7d"};
    return jwt.sign(
      { userId },
      this.secret,
        options
    );
  }

  verifyToken(token: string): { userId: string } {
    return jwt.verify(
      token,
      this.secret
    ) as { userId: string };
  }
}

export default new JWT();