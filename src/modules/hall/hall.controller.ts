import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { HallClientGrpc } from "./hall.grpc";
import { Role } from "@dvltcinema/contracts/gen/ts/account";
import { Protected } from "../../shared/decorators";
import { CreateHallRequest } from "./dto";

@Controller('hall')
export class HallController {
  constructor(private readonly hall: HallClientGrpc) {
  }

  @Protected(Role.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  public async createHall(@Body() data: CreateHallRequest) {
    return this.hall.call("createHall", data);
  }

  @Get("/theater/:id")
  @HttpCode(HttpStatus.OK)
  public async getAll(@Param("id") theaterId: string) {
    const response = await this.hall.call("listHallsByTheater", { theaterId });
    return Array.isArray(response.halls) ? response.halls : [];
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  public async getById(@Param('id') id: string) {
    const { hall } = await this.hall.call("getHall", { id });
    return hall;
  }


}
