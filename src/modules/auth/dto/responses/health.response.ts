import { ApiProperty } from "@nestjs/swagger";

export class HealthResponse {
  @ApiProperty({
    example: "ok",
  })
  status: string;
  @ApiProperty({
    example: "2024-08-20T14:39:12.702Z",
  })
  timestamp: string;
}