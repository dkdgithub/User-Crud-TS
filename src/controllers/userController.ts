import { Request, Response } from "express";
import {UserModel} from "../models/user";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, age, address } = req.body;

    const user = await UserModel.create({ name, age, address });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: "Error creating user", error: err });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  const users = await UserModel.find({});
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await UserModel.findById(req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const updateUser = async (req: Request, res: Response) => {
  const user = await UserModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const deleteUser = async (req: Request, res: Response) => {
  const user = await UserModel.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ message: "Deleted", user });
};
