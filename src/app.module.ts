import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CatsModule } from './Cats/cats.module';
import { OwnerModule } from './Owners/owners.module';
import { AuditModule } from './Audit/audit.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/test'),
    CatsModule,
    OwnerModule,
    AuditModule
  ],
  exports:[MongooseModule]
})
export class AppModule {}
