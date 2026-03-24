import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { SendOtpRequest, TelegramFinalizeRequest, TelegramVerifyRequest, VerifyOtpRequest } from "./dto";
import { ApiOperation } from "@nestjs/swagger";
import { AuthClientGrpc } from "./auth.grpc";
import type { Request, Response } from "express";
import { ConfigService } from "@nestjs/config";

@Controller('auth')
export class AuthController {
  constructor(private readonly client: AuthClientGrpc, private readonly configService: ConfigService) {
  }

  @ApiOperation({
    summary: "Send OTP code",
    description: "Sends a verification code to the user phone number or email",
  })
  @Post("otp/send")
  @HttpCode(HttpStatus.OK)
  async sendOtp(@Body() dto: SendOtpRequest) {
    return this.client.call("sendOtp", dto);
  }

  @ApiOperation({
    summary: "Verify OTP code",
    description: "Verifies a code sent to the user phone or email and returns a access token",
  })
  @Post("otp/verify")
  @HttpCode(HttpStatus.OK)
  async verifyOtp(@Body() dto: VerifyOtpRequest, @Res({ passthrough: true }) res: Response) {
    const { accessToken, refreshToken } = await this.client.call("verifyOtp", dto);

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: this.configService.getOrThrow<string>("NODE_ENV") !== "development",
      domain: this.configService.getOrThrow<string>("COOKIES_DOMAIN"),
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    return { accessToken };
  }

  @ApiOperation({
    summary: "Refresh access token",
    description: "Renews access token using refresh token from cookies"
  })
  @HttpCode(HttpStatus.OK)
  @Post("refresh")
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refreshToken = req.cookies.refresh_token;
    const { accessToken, refreshToken: newRefreshToken } = await this.client.call("refresh", { refreshToken });

    res.cookie("refresh_token", newRefreshToken, {
      httpOnly: true,
      secure: this.configService.getOrThrow<string>("NODE_ENV") !== "development",
      domain: this.configService.getOrThrow<string>("COOKIES_DOMAIN"),
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    return { accessToken };
  }

  @ApiOperation({
    summary: "Logout",
    description: "Clears the refresh token cookies and logs the user out",
  })
  @HttpCode(HttpStatus.OK)
  @Post("logout")
  async logout(@Res({ passthrough: true }) res: Response) {
    res.cookie("refreshToken", "", {
      httpOnly: true,
      secure: this.configService.getOrThrow<string>("NODE_ENV") !== "development",
      domain: this.configService.getOrThrow<string>("COOKIES_DOMAIN"),
      sameSite: "lax",
      expires: new Date(0)
    })
    return { ok: true };
  }

  @Get('telegram')
  @HttpCode(HttpStatus.OK)
  async telegramInit() {
    return this.client.call("telegramInit", {});
  }

  @Post("telegram/verify")
  async verifyTelegram(@Body() dto: TelegramVerifyRequest, @Res({ passthrough: true }) res: Response) {
    const query = JSON.parse(atob(dto.tgAuthResult));


    const result = await this.client.call("telegramVerify", { query })
    if ("url" in result && result.url) return result;

    if (result.accessToken && result.refreshToken) {
      const { accessToken, refreshToken } = result;

      res.cookie("refresh_token", refreshToken, {
        httpOnly: true,
        secure: this.configService.getOrThrow<string>("NODE_ENV") !== "development",
        domain: this.configService.getOrThrow<string>("COOKIES_DOMAIN"),
        sameSite: "lax",
        maxAge: 30 * 24 * 60 * 60 * 1000
      });
      return { accessToken };
    }

    throw new UnauthorizedException("Invalid telegram login response!");
  }

  @HttpCode(HttpStatus.OK)
  @Post("telegram/finalize")
  async finalizeTelegramLogin(@Body() dto: TelegramFinalizeRequest, @Res({ passthrough: true }) res: Response) {
    const { sessionId } = dto;

    const { refreshToken, accessToken } = await this.client.call("telegramConsume", { sessionId })

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: this.configService.getOrThrow<string>("NODE_ENV") !== "development",
      domain: this.configService.getOrThrow<string>("COOKIES_DOMAIN"),
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000
    });
    return { accessToken };
  }


}
