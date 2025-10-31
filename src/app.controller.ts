import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  //dependency injection
  constructor(private readonly appService: AppService) {}

  @Get() //Get method request bydefault /
  getHello(): string {
    return this.appService.getHello();
  }
}
