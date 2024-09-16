import mongoose, { ConnectOptions } from "mongoose";

const dbUrl = process.env.DATABASE_URL as string;
const clientOptions = {
  serverApi: { version: "1", strict: true, deprecationErrors: true },
};

const dbHandler = async () => {
  await mongoose.connect(dbUrl, clientOptions as ConnectOptions);
  await mongoose?.connection?.db?.admin().command({ ping: 1 });
  console.log("Connected to MongoDB!");
};

export default dbHandler;
