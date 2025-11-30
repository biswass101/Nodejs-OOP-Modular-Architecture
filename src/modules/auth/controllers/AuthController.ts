import { Request, Response } from "express";
import { SendResponse } from "../../../shared/utils/sendReponse";
import httpStatus from "http-status"
import { BaseController } from "../../../core/controllers/BaseController";
import { AuthService } from "../services/AuthService";

export class AuthController extends BaseController{
    private sendResponse: SendResponse;
    private authService: AuthService;

    constructor() {
        super();
        this.sendResponse = new SendResponse();
        this.authService = new AuthService();
    }

    async signinUser(req: Request, res: Response){
        const result = "This is a ans result from AuthService signinUser method";
        this.sendResponse.response(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: "User signed in successfully",
            data: result
        })
    }

    async createRefreshToken(req: Request, res: Response){
        const result = await this.authService.createRefreshToken(req.body);
        this.sendResponse.response(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: "Refresh token created successfully",
            data: result
        })
    }
}