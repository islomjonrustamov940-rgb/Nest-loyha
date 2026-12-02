import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { UserModule } from './module/user/user.module.js';
import { JwtModule } from './config/jwt/jwt.module.js';

@Module({
  imports: [DatabaseModule, UserModule, AuthModule, JwtModule]
})
export class AppModule { }
