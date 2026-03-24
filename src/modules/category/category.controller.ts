import { Controller, Get, HttpCode, HttpStatus, Param, Query } from '@nestjs/common';
import { CategoryClientGrpc } from "./category.grpc";

@Controller('categories')
export class CategoryController {
  constructor(private readonly category: CategoryClientGrpc) {
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll() {
    const response = await this.category.call("getAllCategories",{});
    return Array.isArray(response) ? response.categories : response;

  }



}
