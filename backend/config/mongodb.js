const mongoose = require("mongoose");
const dns = require("dns");

// Force Node to use Google/Cloudflare DNS for resolving the MongoDB SRV record
// This fixes the 'queryTxt EREFUSED' error caused by local ISP/router DNS blocking TXT queries.
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
  console.error("Could not set DNS servers:", e);
}

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { family: 4 });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;