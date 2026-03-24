import { IsEnum, IsString, Validate } from "class-validator";
import { IdentifierValidator } from "../../../../shared/validators/identifier.validator";
import { ApiProperty } from "@nestjs/swagger";

export class SendOtpRequest {
  @ApiProperty({
    example: "380990990932",
  })
  @IsString()
  @Validate(IdentifierValidator)
  identifier: string;

  @ApiProperty({
    example: "phone",
    enum: ["phone", "email"],
  })
  @IsEnum(["phone","email"])
  type: "phone" | "email"
}