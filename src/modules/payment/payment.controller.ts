import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";
import { CurrentUser, Protected } from "../../shared/decorators";
import { PaymentClientGrpc } from "./payment.grpc";
import { InitPaymentRequest } from "./dto";

@Controller('payment')
export class PaymentController {
  constructor(private readonly client: PaymentClientGrpc) {
  }

  @ApiOperation({
    summary: "Init payment",
    description: "Initialize payment for user",
  })
  @ApiBearerAuth()
  @Protected()
  @Post("init")
  @HttpCode(HttpStatus.OK)
  async initPayment(@Body() dto: InitPaymentRequest, @CurrentUser() userId: string) {
    return this.client.call("createPayment", { ...dto, userId });
  }


}
