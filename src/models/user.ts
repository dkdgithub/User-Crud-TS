import mongoose, { Schema, Document } from "mongoose";

export interface UserDocument extends Document {
  name: string;
  age: number;
  address: string;
}

const UserSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    address: { type: String, required: true },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<UserDocument>("User", UserSchema);
