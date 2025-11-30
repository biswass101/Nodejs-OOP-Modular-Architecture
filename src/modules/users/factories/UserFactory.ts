import e from "express";
import { IUser } from "../models/User.Model";

export class UserFactory {
    toResponse(user: IUser) {
        return {
           name: user.name,
           email: user.email,
           img: user.img,
           designation: user.designation,
           summary: user.summary,
           role: user.role,
           _id: user._id,
           createdAt: user.createdAt,
           updatedAt: user.updatedAt,
        }
    }
}