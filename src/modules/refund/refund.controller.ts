import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";
import { CurrentUser, Protected } from "../../shared/decorators";
import { RefundClientGrpc } from "./refund.grpc";
import { CreateRefundRequest } from "./dto";

@Controller('refund')
export class RefundController {
  constructor(private readonly client: RefundClientGrpc) {
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create Refund',
    description: 'Create Refund',
  })
  @Protected()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  public createRefund(@Body() dto: CreateRefundRequest, @CurrentUser() userId: string) {
    return this.client.call("createRefund", {
      userId,
      ...dto
    });
  }


}
