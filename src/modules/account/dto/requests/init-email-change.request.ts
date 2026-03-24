import { IsEmail, IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class InitEmailChangeRequest {

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({
    example: "vito.corleone@gmail.com"
  })
  email: string;
}