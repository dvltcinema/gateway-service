import { Injectable } from "@nestjs/common";
import {CategoryServiceClient} from "@dvltcinema/contracts/gen/ts/category"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class CategoryClientGrpc extends AbstractGrpcClient<CategoryServiceClient> {

  constructor(@InjectGrpcClient("CATEGORY_PACKAGE") client: ClientGrpc) {
    super(client, "CategoryClient")
  }


}