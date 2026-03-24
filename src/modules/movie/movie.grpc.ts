import { Injectable } from "@nestjs/common";
import {MovieServiceClient} from "@dvltcinema/contracts/gen/ts/movie"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class MovieClientGrpc extends AbstractGrpcClient<MovieServiceClient> {

  constructor(@InjectGrpcClient("MOVIE_PACKAGE") client: ClientGrpc) {
    super(client, "MovieClient")
  }


}