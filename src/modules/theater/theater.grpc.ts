import { Injectable } from "@nestjs/common";
import {TheaterServiceClient} from "@dvltcinema/contracts/gen/ts/theater"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class TheaterClientGrpc extends AbstractGrpcClient<TheaterServiceClient> {

  constructor(@InjectGrpcClient("THEATER_PACKAGE") client: ClientGrpc) {
    super(client, "TheaterClient")
  }


}