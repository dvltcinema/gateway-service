import { Injectable } from "@nestjs/common";
import {HallServiceClient} from "@dvltcinema/contracts/gen/ts/hall"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class HallClientGrpc extends AbstractGrpcClient<HallServiceClient> {

  constructor(@InjectGrpcClient("HALL_PACKAGE") client: ClientGrpc) {
    super(client, "HallClient")
  }


}