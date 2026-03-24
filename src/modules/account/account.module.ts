import { Global, Module } from '@nestjs/common';
import { AccountClientGrpc } from "./account.grpc";
import { AccountController } from "./account.controller";
import { GrpcModule } from "@dvltcinema/common";

@Global()
@Module({
  imports: [GrpcModule.register(["ACCOUNT_PACKAGE"])],
  controllers: [AccountController],
  providers: [AccountClientGrpc],
  exports: [AccountClientGrpc],
})
export class AccountModule {
}
