import dotenv from "dotenv";

dotenv.config();

const required = (key: string): string => {
    const value = process.env[key];
    if (!value) throw new Error(`Missing environment variable: ${key}`);
    return value;
};

export const env = {
    port: Number(process.env.PORT) || 5000,
    nodeEnv: process.env.NODE_ENV || "development",
    mongoUri: required("MONGODB_URI"),
    dbName: process.env.DB_NAME || "studioSpace-db",
    jwtSecret: required("JWT_SECRET"),
    clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
};