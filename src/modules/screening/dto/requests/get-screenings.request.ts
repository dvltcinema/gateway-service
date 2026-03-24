import { IsISO8601, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class GetScreeningsRequest {

  @ApiProperty({
    example:"hhsdk3342jksjdf",
    description:"Theater id for filter screenings"
  })
  @IsString()
  @IsOptional()
  public theaterId?: string;

  @ApiProperty({
    example: "2024-04-16T14:30:00Z",
    description: "Target format ISO"
  })
  @IsOptional()
  @IsISO8601()
  public date: string;
}