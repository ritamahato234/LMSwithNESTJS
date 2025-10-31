import { Injectable } from '@nestjs/common';
//decprator
@Injectable() 
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
