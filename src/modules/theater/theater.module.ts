import { Module } from '@nestjs/common';
import { TheaterClientGrpc } from "./theater.grpc";
import { TheaterController } from "./theater.controller";
import { GrpcModule } from "@dvltcinema/common";
import { AccountModule } from "../account/account.module";

@Module({
  imports: [GrpcModule.register(["THEATER_PACKAGE"]), AccountModule],
  controllers: [TheaterController],
  providers: [TheaterClientGrpc],
})
export class TheaterModule {
}
