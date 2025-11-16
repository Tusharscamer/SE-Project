import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, index: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  role: { type: String, enum: ["citizen", "clerk", "inspector", "dept_head", "admin"], default: "citizen" },
  password: { type: String, required: true },
  address: { type: String },
  cityZone: { type: String },
  createdAt: { type: Date, default: Date.now }
});
 
// instance method to compare password
userSchema.methods.comparePassword = async function (plain) {
  return bcrypt.compare(plain, this.password);
};

// static helper to create
userSchema.statics.createUser = async function ({ name, email, phone, password, role = "citizen", address, cityZone }) {
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  return this.create({ name, email, phone, role, password, address, cityZone });
};

const User = mongoose.model("User", userSchema);
export default User;
