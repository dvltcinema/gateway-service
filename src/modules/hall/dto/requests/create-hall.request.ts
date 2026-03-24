import { IsArray, IsEnum, IsInt, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

enum SeatType {
  CHAIR = 'chair',
  SOFA2 = 'sofa2',
  SOFA3 = 'sofa3',
}

class RowConfig {
  @ApiProperty({
    example: "10"
  })
  @IsInt()
  public row: number;

  @ApiProperty({
    example: "10"
  })
  @IsInt()
  public columns: number;

  @ApiProperty({
    example: "1799"
  })
  @IsInt()
  public price: number;

  @ApiProperty({
    example: "chair"
  })
  @IsEnum(SeatType)
  public type: SeatType;
}

export class CreateHallRequest {
  @ApiProperty({
    example: 'Main',
  })
  @IsString()
  @IsNotEmpty()
  public name: string;

  @ApiProperty({
    example: 'fff3333',
  })
  @IsString()
  @IsNotEmpty()
  theaterId: string;

  @IsArray()
  @ValidateNested({
    each: true,
  })
  @Type(() => RowConfig)
  layout: RowConfig[];


}