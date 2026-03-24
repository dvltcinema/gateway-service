import { IsEmail, IsNotEmpty, IsNumberString, Length } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ConfirmEmailChangeRequest {

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({
    example: "vito.corleone@gmail.com"
  })
  email: string;

  @IsNumberString()
  @IsNotEmpty()
  @Length(6,6)
  @ApiProperty({
    example: "123456",
  })
  code:string;


}