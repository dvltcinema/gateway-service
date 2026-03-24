import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class TelegramVerifyRequest {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: "eyJpZCI6NTkzNDY0NDcwLCJmaXJzdF9uYW1lIjoiQW50b24iLCJ1c2Vybm..."
  })
  tgAuthResult: string;
}