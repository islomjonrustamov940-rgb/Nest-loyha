import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { DatabaseService } from '../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import bcrypt from "bcrypt"



@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) {}

  async login(data: LoginDto) {

    const {email, password} = data

    const user = await this.prisma.user.findUnique({where :{ email}})

    if (!user) throw new NotFoundException("Oldin royhatdan oting javob Qoyyag'i ! ")


      if (user.password) {
        const isValid = await bcrypt.compare(password, user.password)
      }



  }






  }







