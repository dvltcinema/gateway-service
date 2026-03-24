import { Module } from '@nestjs/common';
import { UsersClientGrpc } from "./users.grpc";
import { UsersController } from "./users.controller";
import { GrpcModule } from "@dvltcinema/common";
import { MediaClientGrpc } from "../media/media.grpc";

@Module({
  imports: [GrpcModule.register(["USERS_PACKAGE", "MEDIA_PACKAGE"])],
  controllers: [UsersController],
  providers: [UsersClientGrpc, MediaClientGrpc],
})
export class UsersModule {
}
