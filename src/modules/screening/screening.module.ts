import { Module } from '@nestjs/common';
import { ScreeningController } from "./screening.controller";
import { GrpcModule } from "@dvltcinema/common";
import { AccountModule } from "../account/account.module";
import { ScreeningClientGrpc } from "./screening.grpc";

@Module({
  imports: [GrpcModule.register(["SCREENING_PACKAGE"]), AccountModule],
  controllers: [ScreeningController],
  providers: [ScreeningClientGrpc],
})
export class ScreeningModule {
}
