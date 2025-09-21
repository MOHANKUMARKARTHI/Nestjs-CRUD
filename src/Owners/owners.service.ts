import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Owner, OwnerDocument } from '../Owners/schemas/owners.schema';

@Injectable()
export class OwnerService {
  constructor(@InjectModel(Owner.name) private ownerModel: Model<OwnerDocument>) {}
  async create(ownerData: Partial<Owner>): Promise<OwnerDocument> {
    const createdOwner = new this.ownerModel(ownerData);
    return createdOwner.save();
  }

  async findAll(): Promise<Owner[]> {
    return this.ownerModel.find().exec();
  }

  async findOne(id: string): Promise<Owner> {
    const owner = await this.ownerModel.findById(id).exec();
    if (!owner) throw new NotFoundException(`Owner with ID ${id} not found`);
    return owner;
  }

  async update(id: string, updateData: Partial<Owner>): Promise<Owner> {
    const updatedOwner = await this.ownerModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    if (!updatedOwner) throw new NotFoundException(`Owner with ID ${id} not found`);
    return updatedOwner;
  }

  async remove(id: string): Promise<Owner> {
    const deletedOwner = await this.ownerModel.findByIdAndDelete(id).exec();
    if (!deletedOwner) throw new NotFoundException(`Owner with ID ${id} not found`);
    return deletedOwner;
  }
}
