import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';
import { Cat, CatSchema } from './schemas/cat.schema';
import { OwnerModule } from '../Owners/owners.module'; // fix folder case
import { AuditModule } from '../Audit/audit.module'; // use relative path for consistency

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }]),
    OwnerModule, // to create or fetch Owner
    AuditModule, // provides AuditService for CatsService
  ],
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService], // export CatsService if used in other modules
})
export class CatsModule {}
