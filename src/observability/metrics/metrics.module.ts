import { Global, Module } from "@nestjs/common";
import {
  makeCounterProvider,
  makeGaugeProvider,
  makeHistogramProvider,
  PrometheusModule
} from "@willsoto/nestjs-prometheus";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { GrpcMetricsInterceptor } from "./grpc-metrics.interceptor";

@Global()
@Module({
  imports: [PrometheusModule.register({
    path: "/metrics",
    defaultMetrics: {
      enabled: true,
    }
  })],
  providers: [
    makeHistogramProvider({
      name: "http_request_duration_seconds",
      help: "HTTP request latency",
      labelNames: ["service", "method", "route", "status"],
      buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 3, 5]
    }),
    makeGaugeProvider({
      name: "http_request_in_flight",
      help: "Current number of in-flight requests",
      labelNames: ["service"]
    }),
    makeCounterProvider({
      name: "http_requests_total",
      help: "Total HTTP requests",
      labelNames: ["service", "method", "route", "status"]
    }),
    GrpcMetricsInterceptor,
    {
      provide: APP_INTERCEPTOR,
      useClass: GrpcMetricsInterceptor
    }
  ]
})
export class MetricsModule {
}