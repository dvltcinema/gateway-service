import { Injectable } from "@nestjs/common";
import type {
  BookingServiceClient,
} from "@dvltcinema/contracts/gen/ts/booking"
import type { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "../../shared/grpc/abstract-grpc.client";
import { InjectGrpcClient } from "@dvltcinema/common";

@Injectable()
export class BookingClientGrpc extends AbstractGrpcClient<BookingServiceClient> {

  constructor(@InjectGrpcClient("BOOKING_PACKAGE") client: ClientGrpc) {
    super(client, "BookingService")
  }


}