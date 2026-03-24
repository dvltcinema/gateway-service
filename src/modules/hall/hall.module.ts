import { Module } from '@nestjs/common';
import { HallController } from "./hall.controller";
import { GrpcModule } from "@dvltcinema/common";
import { AccountModule } from "../account/account.module";
import { HallClientGrpc } from "./hall.grpc";

@Module({
  imports: [GrpcModule.register(["HALL_PACKAGE"]), AccountModule],
  controllers: [HallController],
  providers: [HallClientGrpc],
})
export class HallModule {
}
