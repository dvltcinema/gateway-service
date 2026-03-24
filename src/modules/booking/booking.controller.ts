import { Body, Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";
import { CurrentUser, Protected } from "../../shared/decorators";
import { BookingClientGrpc } from "./booking.grpc";

@Controller('bookings')
export class BookingController {
  constructor(private readonly client: BookingClientGrpc) {
  }

  @ApiOperation({
    summary: "Init payment",
    description: "Initialize payment for user",
  })
  @ApiBearerAuth()
  @Protected()
  @Get()
  @HttpCode(HttpStatus.OK)
  async getBookingMethods(@CurrentUser() userId: string) {
    const res = await this.client.call("getUserBookings", { userId });

    return Array.isArray(res.items) ? res.items : [];
  }


}
