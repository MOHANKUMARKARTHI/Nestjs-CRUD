import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OwnerService } from './owners.service';
import { OwnerController } from './owners.controller';
import { Owner, OwnerSchema } from '../Owners/schemas/owners.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Owner.name, schema: OwnerSchema }])],
  controllers: [OwnerController],
  providers: [OwnerService],
  exports: [OwnerService ,MongooseModule], // export to CatsModule
})
export class OwnerModule {}
