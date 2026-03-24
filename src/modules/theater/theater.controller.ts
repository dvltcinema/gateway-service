import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { TheaterClientGrpc } from "./theater.grpc";
import { Protected } from "../../shared/decorators";
import { Role } from "@dvltcinema/contracts/gen/ts/account";
import { CreateTheaterRequest } from "./dto";

@Controller('theater')
export class TheaterController {
  constructor(private readonly theater: TheaterClientGrpc) {
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  public async getAll() {
    const response = await this.theater.call("listTheaters", {});
    return Array.isArray(response.theaters) ? response.theaters : [];
  }

  @Protected(Role.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  public async create(@Body() dto: CreateTheaterRequest) {
    return this.theater.call("createTheater", dto);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  public async getById(@Param('id') id: string) {
    return this.theater.call("getTheater", { id });
  }


}
