const dns = require("dns");
const mongoose = require("mongoose");

const resolveAtlasSrv = (uri) => {
  if (!uri || !uri.startsWith("mongodb+srv://")) return Promise.resolve();

  const withoutPrefix = uri.replace(/^mongodb\+srv:\/\//i, "");
  const hostname = withoutPrefix
    .replace(/^[^@]+@/, "")
    .split("/")[0]
    .split("?")[0];

  return new Promise((resolve, reject) => {
    dns.resolveSrv(`_mongodb._tcp.${hostname}`, (err, records) => {
      if (!err) return resolve(records);

      if (err.code === "ECONNREFUSED") {
        dns.setServers(["1.1.1.1", "8.8.8.8"]);
        dns.resolveSrv(`_mongodb._tcp.${hostname}`, (err2, records2) => {
          if (err2) return reject(err2);
          resolve(records2);
        });
        return;
      }

      reject(err);
    });
  });
};

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI is not defined in environment variables.");
    }

    await resolveAtlasSrv(uri);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message || error);
    process.exit(1);
  }
};

module.exports = connectDB;