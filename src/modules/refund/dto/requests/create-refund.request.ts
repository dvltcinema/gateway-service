import { IsNotEmpty, IsString } from "class-validator";

export class CreateRefundRequest {
  @IsString()
  @IsNotEmpty()
  bookingId: string;
}