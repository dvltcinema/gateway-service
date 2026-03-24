import { IsBoolean, IsInt, IsOptional, IsString, Min, Max } from "class-validator";
import { Transform } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class GetMoviesRequest {
  @ApiPropertyOptional({
    example: "classic",
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value.toString().trim())
  category: string;


  @ApiPropertyOptional({
    example: "true",
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === "true") return true;
    else if (value === "false") return false;
    return value;
  })
  random: boolean;


  @ApiPropertyOptional({
    example: "12",
  })
  @IsInt()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => (value !== undefined) ? Number(value) : undefined)
  limit: number;

}