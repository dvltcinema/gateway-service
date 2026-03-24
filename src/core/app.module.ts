import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthModule } from "../modules/auth/auth.module";
import { PassportModule } from "@dvltcinema/passport";
import { getPassportConfig } from "./config";
import { AccountModule } from "../modules/account/account.module";
import { UsersModule } from "../modules/users/users.module";
import process from "node:process";
import { ObservabilityModule } from "../observability/observability.module";
import { MovieModule } from "../modules/movie/movie.module";
import { CategoryModule } from "../modules/category/category.module";
import { TheaterModule } from "../modules/theater/theater.module";
import { HallModule } from "../modules/hall/hall.module";
import { SeatModule } from "../modules/seat/seat.module";
import { ScreeningModule } from "../modules/screening/screening.module";
import { PaymentModule } from "../modules/payment/payment.module";
import { RefundModule } from "../modules/refund/refund.module";
import { BookingModule } from "../modules/booking/booking.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        `.env.${process.env.NODE_ENV}.local`,
        `.env.${process.env.NODE_ENV}`,
        ".env"
      ],
    }),
    PassportModule.registerAsync({
      useFactory: getPassportConfig,
      inject: [ConfigService]
    }),
    AuthModule,
    AccountModule,
    UsersModule,
    ObservabilityModule,
    MovieModule,
    CategoryModule,
    TheaterModule,
    HallModule,
    SeatModule,
    ScreeningModule,
    PaymentModule,
    RefundModule,
    BookingModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    ConfigService,

  ]
})
export class AppModule {
}
