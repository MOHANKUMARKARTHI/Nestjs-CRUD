import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog, AuditLogDocument } from './schemas/audit.schema';

@Injectable()
export class AuditService {
  constructor(
    @InjectModel(AuditLog.name) private auditModel: Model<AuditLogDocument>,
  ) {}

  async logChange(
    entityType: string,
    entityId: string,
    changedBy: string,
    changes: Record<string, { oldValue: any; newValue: any }>,
  ) {
    // Convert changes object to array
    const changesArray = Object.keys(changes).map(key => ({
      field: key,
      oldValue: changes[key].oldValue,
      newValue: changes[key].newValue,
    }));

    return this.auditModel.create({
      entityType,
      entityId,
      changedBy,
      changes: changesArray,
    });
  }

  async getAuditLogs(entityType: string, entityId: string) {
    return this.auditModel.find({ entityType, entityId }).sort({ createdAt: -1 }).lean();
  }
}
