
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Connect to test database
export const connectTestDB = async () => {
  try {
    const testURI = process.env.MONGO_URI;

    if (!testURI) {
      throw new Error("MONGO_URI is missing in .env file");
    }

    await mongoose.connect(testURI);

    console.log("Test database connected");
  } catch (error) {
    console.error("Test database connection failed:", error);
    throw error;
  }
};

// Clear test data before each test
export const clearTestDB = async () => {
  try {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
      await collections[key].deleteMany({});
    }

    console.log("Test data cleared");
  } catch (error) {
    console.error("Failed to clear test data:", error);
    throw error;
  }
};

// Disconnect after all tests
export const closeTestDB = async () => {
  try {
    await mongoose.connection.close();
    console.log("Test database disconnected");
  } catch (error) {
    console.error("Database disconnect failed:", error);
    throw error;
  }
};
