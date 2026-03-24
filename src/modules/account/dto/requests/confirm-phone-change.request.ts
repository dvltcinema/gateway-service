import { IsNotEmpty, IsNumberString, Length, Matches } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ConfirmPhoneChangeRequest {

  @IsNotEmpty()
  @ApiProperty({
    example: "380990990932"
  })
  @Matches(/^\+?[0-9]{7,15}$/)
  phone: string;

  @IsNumberString()
  @IsNotEmpty()
  @Length(6,6)
  @ApiProperty({
    example: "123456",
  })
  code:string;


}