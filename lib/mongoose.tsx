import mongoose, { ConnectOptions } from "mongoose";

const dbUrl = process.env.DATABASE_URL as string;

const dbHandler = async () => {
  await mongoose
    .connect(dbUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    } as ConnectOptions)
    .catch((err) => {
      console.log("Connection Error");
      console.log(err);
    });
};

export default dbHandler;
