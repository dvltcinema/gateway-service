import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";


export class CreateTheaterRequest {
  @ApiProperty({
    example: "Liker",
  })
  @IsString()
  @IsNotEmpty()
  public name: string;


  @ApiProperty({
    example: "Beer street 32a",
  })
  @IsString()
  @IsNotEmpty()
  public address: string;


}