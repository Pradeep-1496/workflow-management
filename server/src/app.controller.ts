import { Controller, Get, Res } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('*')
  serveApp(@Res() reply: any) {
    return reply.sendFile('index.html');
  }
}
