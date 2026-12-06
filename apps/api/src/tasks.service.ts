import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service';
@Injectable()
export class TasksService {
  constructor(private prisma:PrismaService) {}
  list(userId:string) { return this.prisma.task.findMany({where:{userId},include:{application:true},orderBy:{dueAt:'asc'}}); }
  async create(userId:string,dto:any) {
    if(dto.applicationId) {
      const app=await this.prisma.application.findFirst({where:{id:dto.applicationId,userId}});
      if(!app) throw new NotFoundException('Application not found');
    }
    return this.prisma.task.create({data:{...dto,dueAt:new Date(dto.dueAt),userId}});
  }
  async update(userId:string,id:string,dto:any) {
    const task=await this.prisma.task.findFirst({where:{id,userId}});
    if(!task) throw new NotFoundException('Task not found');
    return this.prisma.task.update({where:{id},data:{...dto,...(dto.dueAt?{dueAt:new Date(dto.dueAt)}:{})}});
  }
  async remove(userId:string,id:string) {
    const task=await this.prisma.task.findFirst({where:{id,userId}});
    if(!task) throw new NotFoundException('Task not found');
    await this.prisma.task.delete({where:{id}}); return {success:true};
  }
}
