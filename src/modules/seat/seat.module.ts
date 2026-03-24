import { Module } from '@nestjs/common';
import { SeatController } from "./seat.controller";
import { GrpcModule } from "@dvltcinema/common";
import { AccountModule } from "../account/account.module";
import { SeatClientGrpc } from "./seat.grpc";

@Module({
  imports: [GrpcModule.register(["SEAT_PACKAGE"]), AccountModule],
  controllers: [SeatController],
  providers: [SeatClientGrpc],
})
export class SeatModule {
}
