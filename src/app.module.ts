import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './products/product.module';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/user.module';

@Module({
  imports: [PrismaModule, ProductModule, UsersModule],
  controllers: [AppController],
  providers: [ AppService],
})
export class AppModule {}
