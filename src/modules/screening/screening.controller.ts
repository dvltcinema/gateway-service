import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { ScreeningClientGrpc } from "./screening.grpc";
import { CreateScreeningRequest, GetScreeningsRequest } from "./dto";

@Controller('screenings')
export class ScreeningController {
  constructor(private readonly screening: ScreeningClientGrpc) {

  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateScreeningRequest) {
    return this.screening.call("createScreening", dto);
  }


  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll(@Query() dto: GetScreeningsRequest) {
    const response = await this.screening.call("getScreenings", dto);
    return Array.isArray(response.screenings) ? response.screenings : [];
  }

  @Get(":id")
  @HttpCode(HttpStatus.OK)
  async getById(@Param("id") id: string) {
    const { screening } = await this.screening.call("getScreening", { id });
    return screening;
  }

  @Get("movie/:id")
  @HttpCode(HttpStatus.OK)
  async getByMovie(@Param("id") movieId: string, @Query("date") date?: string) {
    const response = await this.screening.call("getScreeningsByMovie", { movieId, date });
    return Array.isArray(response.screenings) ? response.screenings : [];
  }


}
