import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../guards";
import { Role } from "@dvltcinema/contracts/gen/ts/account";
import { Roles } from "./roles.decorator";

export const Protected = (...roles: Role[]) => {
  if(roles.length === 0) applyDecorators(UseGuards(AuthGuard));
  return applyDecorators(Roles(...roles),UseGuards(AuthGuard));
}