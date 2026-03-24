import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class GetMeResponse {
  @ApiProperty({
    example: "V1StGXR8_Z5jdHi6B-myT"
  })
  id: string;

  @ApiProperty({
    example: "Anton Chigurh"
  })
  name: string;

  @ApiProperty({
    example: "anton.chigurh@gmail.com"
  })
  email: string;
  @ApiProperty({
    example: "380990999999"
  })
  phone: string;
  @ApiPropertyOptional({
    example: "https://cdn.dvltcinema.com/users/fsljf3sldkfsk3"
  })
  avatar: string;
}