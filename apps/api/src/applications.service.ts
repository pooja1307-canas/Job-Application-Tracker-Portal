import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service';
@Injectable()
export class ApplicationsService {
  constructor(private prisma:PrismaService) {}
  list(userId:string,search?:string) {
    return this.prisma.application.findMany({where:{userId,...(search?{OR:[{company:{contains:search,mode:'insensitive'}},{roleTitle:{contains:search,mode:'insensitive'}}]}:{})},include:{tasks:true},orderBy:{updatedAt:'desc'}});
  }
  create(userId:string,data:any) { return this.prisma.application.create({data:{...data,userId}}); }
  async get(userId:string,id:string) {
    const item=await this.prisma.application.findFirst({where:{id,userId},include:{tasks:{orderBy:{dueAt:'asc'}}}});
    if(!item) throw new NotFoundException('Application not found'); return item;
  }
  async update(userId:string,id:string,data:any) {
    await this.get(userId,id);
    return this.prisma.application.update({where:{id},data});
  }
  async remove(userId:string,id:string) {
    await this.get(userId,id);
    await this.prisma.application.delete({where:{id}});
    return {success:true};
  }
}
