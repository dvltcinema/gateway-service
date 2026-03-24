import { Injectable } from "@nestjs/common";
import type {
  PaymentServiceClient,
} from "@dvltcinema/contracts/gen/ts/payment"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class PaymentClientGrpc extends AbstractGrpcClient<PaymentServiceClient> {

  constructor(@InjectGrpcClient("PAYMENT_PACKAGE") client: ClientGrpc) {
    super(client, "PaymentService")
  }


}