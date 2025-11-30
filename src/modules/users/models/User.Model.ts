import mongoose, { Schema, model, Types } from "mongoose";

export interface IUser extends Document {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  img: string;
  designation: string;
  summary: string;
  role: "admin";
  createdAt?: Date;
  updatedAt?: Date;
}

export class UserModel {
  public model: mongoose.Model<IUser>;

  constructor() {
    this.model = model<IUser>("User", this.getSchema());
  }
  private getSchema(): Schema<IUser> {
    return new Schema<IUser>(
      {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        img: { type: String, default: "" },
        designation: { type: String, default: "" },
        summary: { type: String, default: "" },
        role: { type: String, default: "admin" },
      },
      { timestamps: true }
    );
  }
}
