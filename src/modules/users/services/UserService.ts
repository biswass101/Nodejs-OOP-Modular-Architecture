import { UserRepository } from "../repositories/UserRepository";
import ApiError from "../../../shared/utils/apiError";
import httpStatus from "http-status";
import { HashService } from "../../../core/utils/hash.service";
import { IUser } from "../models/User.Model";
import { UserFactory } from "../factories/UserFactory";

export class UserService {
    private userRepo: UserRepository;
    private hashService: HashService;
    private userFactory = new UserFactory();
    
  constructor() {
    this.userRepo = new UserRepository();
    this.hashService = new HashService();
  }

  async createUser(user: IUser) {
    const isExists = await this.userRepo.findByEmail(user.email);
    if(isExists) throw new ApiError(httpStatus.CONFLICT, "User Already Exists");
    const hashed = await this.hashService.hash(user.password);
    user.password = hashed

    const result = await this.userRepo.create(user)
    return this.userFactory.toResponse(result);
  }

  async getAllUsers() {
    const result = await this.userRepo.findAll();
    return result.map(user => this.userFactory.toResponse(user));
  }

  async getUserById(id: string) {
    const isExists = await this.userRepo.findById(id)
    if(!isExists) throw new ApiError(httpStatus.NOT_FOUND, "User not found");
    const result = await this.userRepo.findById(id);
    return this.userFactory.toResponse(result!);
  }

  async getUserByEmail(email: string) {
    const result =  await this.userRepo.findByEmail(email);
    return this.userFactory.toResponse(result!);
  }

  async updateUser(id: string, data: Partial<IUser>) {
    const result = await this.userRepo.update(id, data)
    return this.userFactory.toResponse(result!);
  }

  async deleteUser(id: string) {
    const result =  await this.userRepo.delete(id);
    return this.userFactory.toResponse(result!);
  }
}