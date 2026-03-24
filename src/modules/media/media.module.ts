import { Module } from '@nestjs/common';
import { GrpcModule } from "@dvltcinema/common";
import { MediaClientGrpc } from "./media.grpc";

@Module({
  imports: [GrpcModule.register(["MEDIA_PACKAGE"])],
  providers: [MediaClientGrpc],
  exports: [MediaClientGrpc],
})
export class MediaModule {
}
