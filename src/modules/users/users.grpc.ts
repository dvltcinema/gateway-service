import { Injectable } from "@nestjs/common";
import type {
  UserServiceClient,
} from "@dvltcinema/contracts/gen/ts/users"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class UsersClientGrpc extends AbstractGrpcClient<UserServiceClient> {

  constructor(@InjectGrpcClient("USERS_PACKAGE") client: ClientGrpc) {
    super(client, "UserService")
  }


}