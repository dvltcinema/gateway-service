import { Injectable } from "@nestjs/common";
import type {
  AccountServiceClient,
} from "@dvltcinema/contracts/gen/ts/account"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class AccountClientGrpc extends AbstractGrpcClient<AccountServiceClient> {

  constructor(@InjectGrpcClient("ACCOUNT_PACKAGE") client: ClientGrpc) {
    super(client, "AccountService")
  }


}