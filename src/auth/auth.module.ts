import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './auth.service.js'
import { AuthModule } from '/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
