import { IsEnum, IsNotEmpty, IsNumberString, IsString, Length, Validate } from "class-validator";
import { IdentifierValidator } from "../../../../shared/validators/identifier.validator";
import { ApiProperty } from "@nestjs/swagger";

export class VerifyOtpRequest {
  @ApiProperty({
    example: "380990990932",
  })
  @IsString()
  @Validate(IdentifierValidator)
  identifier: string;

  @IsNumberString()
  @IsNotEmpty()
  @Length(6,6)
  @ApiProperty({
    example: "123456",
  })
  code:string;

  @ApiProperty({
    example: "phone",
    enum: ["phone", "email"],
  })
  @IsEnum(["phone","email"])
  type: "phone" | "email"
}