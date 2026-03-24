import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";
import type {
  ConfirmEmailChangeRequest,
  ConfirmPhoneChangeRequest,
  InitEmailChangeRequest,
  InitPhoneChangeRequest
} from "./dto";
import { AccountClientGrpc } from "./account.grpc";
import { CurrentUser, Protected } from "../../shared/decorators";

@Controller('account')
export class AccountController {
  constructor(private readonly client: AccountClientGrpc) {
  }

  @ApiOperation({
    summary: "Init email change",
    description: "Sends confirmation code to a new email address",
  })
  @ApiBearerAuth()
  @Protected()
  @Post("email/init")
  @HttpCode(HttpStatus.OK)
  async initEmailChange(@Body() dto: InitEmailChangeRequest, @CurrentUser() userId: string) {
    return this.client.call("initEmailChange", { ...dto, userId });
  }

  @ApiOperation({
    summary: "Confirm email change",
    description: "Verifies confirmation code and updates user email",
  })
  @ApiBearerAuth()
  @Protected()
  @Post("email/confirm")
  @HttpCode(HttpStatus.OK)
  async confirmEmailChange(@Body() dto: ConfirmEmailChangeRequest, @CurrentUser() userId: string) {
    return this.client.call("confirmEmailChange", { ...dto, userId });
  }

  @ApiOperation({
    summary: "Init phone number change",
    description: "Sends confirmation code to a new phone number",
  })
  @ApiBearerAuth()
  @Protected()
  @Post("phone/init")
  @HttpCode(HttpStatus.OK)
  async initPhoneChange(@Body() dto: InitPhoneChangeRequest, @CurrentUser() userId: string) {
    return this.client.call("initPhoneChange", { ...dto, userId });
  }

  @ApiOperation({
    summary: "Confirm phone number change",
    description: "Verifies confirmation code and updates user phone number",
  })
  @ApiBearerAuth()
  @Protected()
  @Post("phone/confirm")
  @HttpCode(HttpStatus.OK)
  async confirmPhoneChange(@Body() dto: ConfirmPhoneChangeRequest, @CurrentUser() userId: string) {
    return this.client.call("confirmPhoneChange", { ...dto, userId });
  }


}
