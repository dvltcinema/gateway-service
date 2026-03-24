import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class TelegramFinalizeRequest {

  @ApiProperty({
    example:"ds323ldskj324kjld",
  })
  @IsString()
  @IsNotEmpty()
  sessionId: string
}