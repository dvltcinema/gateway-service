import { IsNotEmpty, Matches } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class InitPhoneChangeRequest {

  @IsNotEmpty()
  @ApiProperty({
    example: "380990990932"
  })
  @Matches(/^\+?[0-9]{7,15}$/)
  phone: string;
}