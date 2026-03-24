import { Injectable } from "@nestjs/common";
import {SeatServiceClient} from "@dvltcinema/contracts/gen/ts/seat"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class SeatClientGrpc extends AbstractGrpcClient<SeatServiceClient> {

  constructor(@InjectGrpcClient("SEAT_PACKAGE") client: ClientGrpc) {
    super(client, "SeatClient")
  }


}