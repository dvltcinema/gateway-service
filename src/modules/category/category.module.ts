import { Module } from '@nestjs/common';
import { CategoryClientGrpc } from "./category.grpc";
import { CategoryController } from "./category.controller";
import { GrpcModule } from "@dvltcinema/common";

@Module({
  imports: [GrpcModule.register(["CATEGORY_PACKAGE"])],
  controllers: [CategoryController],
  providers: [CategoryClientGrpc],
  exports: [CategoryClientGrpc],
})
export class CategoryModule {
}
