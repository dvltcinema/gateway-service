import { type CanActivate, type ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import type { Request } from "express";
import { PassportService } from "@dvltcinema/passport";


@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private readonly passportService: PassportService) {
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = this.extractToken(request);
    if (!token) {
      throw new UnauthorizedException("Token not provided");
    }

    const result = this.passportService.verify(token);
    if (!result.valid) {
      throw new UnauthorizedException(result.reason);
    }

    request.user = {
      id: result.userId
    }

    return true
  }

  private extractToken(req: Request) {
    const header = req.headers.authorization;
    if (!header) {
      throw new UnauthorizedException("Authentication header missing");
    }

    if (!header.startsWith("Bearer ")) {
      throw new UnauthorizedException("Invalid Bearer token");
    }

    return header.replace(/^Bearer\s+/i, "").trim();
  }

}