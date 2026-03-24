import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { SeatClientGrpc } from "./seat.grpc";

@Controller('seats')
export class SeatController {
  constructor(private readonly seat: SeatClientGrpc) {
  }

  @Get("hall/:hallId/screen/:screenId")
  @HttpCode(HttpStatus.OK)
  public async listByHall(@Param("hallId") hallId: string,
                          @Param("screenId") screeningId: string) {
    const { seats } = await this.seat.call("listSeatsByHall", { hallId, screeningId });
    return Array.isArray(seats) ? seats : [];
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  public async getById(@Param('id') id: string) {
    const { seat } = await this.seat.call("getSeat", { id });
    return seat;
  }


}
