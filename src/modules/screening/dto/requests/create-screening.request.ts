import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";


export class CreateScreeningRequest {
  @ApiProperty({
    example: "jksss32jjs4",
  })
  @IsNotEmpty()
  @IsString()
  public movieId: string;

  @ApiProperty({
    example: "jksss32jjs4",
  })
  @IsNotEmpty()
  @IsString()
  public hallId: string;

  @ApiProperty({
    example: "2024-03-16T14:30:00Z"
  })
  @IsNotEmpty()
  @IsString()
  public startAt: string;


  @ApiProperty({
    example: "2024-04-16T14:30:00Z"
  })
  @IsNotEmpty()
  @IsString()
  public endAt: string;


}