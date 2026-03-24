import { Injectable } from "@nestjs/common";
import {ScreeningServiceClient} from "@dvltcinema/contracts/gen/ts/screening"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class ScreeningClientGrpc extends AbstractGrpcClient<ScreeningServiceClient> {

  constructor(@InjectGrpcClient("SCREENING_PACKAGE") client: ClientGrpc) {
    super(client, "ScreeningClient")
  }


}