import { Module } from '@nestjs/common';
import { MovieClientGrpc } from "./movie.grpc";
import { MovieController } from "./movie.controller";
import { GrpcModule } from "@dvltcinema/common";

@Module({
  imports: [GrpcModule.register(["MOVIE_PACKAGE"])],
  controllers: [MovieController],
  providers: [MovieClientGrpc],
  exports: [MovieClientGrpc],
})
export class MovieModule {
}
