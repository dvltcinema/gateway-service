import { Injectable } from "@nestjs/common";
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class MediaClientGrpc extends AbstractGrpcClient<MediaClientGrpc> {

  constructor(@InjectGrpcClient("MEDIA_PACKAGE") client: ClientGrpc) {
    super(client, "MediaService")
  }


}