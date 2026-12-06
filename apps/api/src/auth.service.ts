import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from './prisma.service';
@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}
  async register(dto: {name:string;email:string;password:string}) {
    const email = dto.email.toLowerCase().trim();
    if (await this.prisma.user.findUnique({where:{email}})) throw new ConflictException('Email already registered');
    const user = await this.prisma.user.create({data:{name:dto.name.trim(),email,passwordHash:await bcrypt.hash(dto.password,12)}});
    return this.result(user.id, user.name, user.email);
  }
  async login(dto: {email:string;password:string}) {
    const user = await this.prisma.user.findUnique({where:{email:dto.email.toLowerCase().trim()}});
    if (!user || !(await bcrypt.compare(dto.password,user.passwordHash))) throw new UnauthorizedException('Incorrect email or password');
    return this.result(user.id,user.name,user.email);
  }
  private result(id:string,name:string,email:string) {
    return {accessToken:this.jwt.sign({sub:id,email}),user:{id,name,email}};
  }
}
