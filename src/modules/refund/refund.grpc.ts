import { Injectable } from "@nestjs/common";
import type {
  RefundServiceClient,
} from "@dvltcinema/contracts/gen/ts/refund"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class RefundClientGrpc extends AbstractGrpcClient<RefundServiceClient> {

  constructor(@InjectGrpcClient("REFUND_PACKAGE") client: ClientGrpc) {
    super(client, "RefundService")
  }


}