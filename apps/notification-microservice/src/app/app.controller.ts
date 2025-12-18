import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order-created')
  sendOrderCreatedNotification(@Payload() data: any) {
    console.log('[Notification-service]: Sending order created email', data);
  }

  @MessagePattern('payment-succeed')
  sendPaymentSuceededNotification(@Payload() data: any) {
    console.log('[Notification-service]: Sending paymentsuceeded email', data);
  }
}
