import { Controller, Get, Res } from '@nestjs/common';
import type { FastifyReply } from 'fastify';

@Controller()
export class AppController {
  @Get('*')
  serveAngular(@Res() reply: FastifyReply) {
    return reply.sendFile('index.html');
  }
}
