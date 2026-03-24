import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AccountClientGrpc } from "../../modules/account/account.grpc";
import { ROLES_KEY } from "../decorators";
import {Role} from "@dvltcinema/contracts/gen/ts/account"

export enum RoleType {
  USER ="USER",
  ADMIN = "ADMIN",
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector,
              private readonly accountClient: AccountClientGrpc) {
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [context.getHandler(), context.getClass()]);
    if (!required || required.length === 0) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException("User context missing!");
    }

    const account = await this.accountClient.call("getAccount",{id: user.id});
    if (!account) {
      throw new NotFoundException("Account not found!");
    }
    if(!required.includes(account.role))
      throw new ForbiddenException("You don't have permission to access!");

    return true;
  }

}