import { Controller, Get } from '@nestjs/common';

import { AppService } from './app.service';
import { ApiOkResponse, ApiOperation } from "@nestjs/swagger";
import { HealthResponse } from "../modules/auth/dto";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {
  }

  @ApiOperation({
    summary: "Welcome end point",
    description: "Returns simple api welcome message"
  })
  @Get()
  async getHello() {
    return this.appService.getHello();
  }

  @ApiOkResponse({
    type: HealthResponse,
  })
  @ApiOperation({
    summary: "Health check",
    description: "Check is gateway running"
  })
  @Get("/health")
  async health() {
    return this.appService.health();
  }

}
