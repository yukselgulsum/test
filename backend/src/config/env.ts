import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || "4000", 10),
  db: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "vroomhouse",
  },
  jwtSecret: process.env.JWT_SECRET || "dev_secret_change_me",
  nodeEnv: process.env.NODE_ENV || "development",
};
