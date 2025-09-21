import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Cat, CatDocument } from './schemas/cat.schema';
import { Owner, OwnerDocument } from '../Owners/schemas/owners.schema';
import { CreateCatDto } from './dto/create-cat';
import { UpdateCatDto } from './dto/update-cat-dto';
import { AuditService } from '../Audit/audit.service';

@Injectable()
export class CatsService {
  constructor(
    @InjectModel(Cat.name) private catModel: Model<CatDocument>,
    @InjectModel(Owner.name) private ownerModel: Model<OwnerDocument>,
    private readonly auditService: AuditService,
  ) {}

  /** Create a new Cat (and Owner if needed) */
  async create(createCatDto: CreateCatDto): Promise<Cat> {
    let ownerId: string | undefined = createCatDto.owner?._id;

    // If owner object provided without _id → create new Owner
    if (!ownerId && createCatDto.owner) {
      const newOwner = new this.ownerModel({
        name: createCatDto.owner.name,
        email: createCatDto.owner.email,
        phone: createCatDto.owner.phone,
      });
      const savedOwner = await newOwner.save();
      ownerId = savedOwner._id.toString();
    }

    const createdCat = new this.catModel({
      name: createCatDto.name,
      age: createCatDto.age,
      breed: createCatDto.breed,
      owner: ownerId,
    });

    return createdCat.save();
  }

  /** Get all Cats */
  async findAll(): Promise<Cat[]> {
    return this.catModel.find().populate('owner').exec();
  }

  /** Get one Cat by ID */
  async findOne(id: string): Promise<Cat> {
    const cat = await this.catModel.findById(id).populate('owner').exec();
    if (!cat) throw new NotFoundException(`Cat with ID ${id} not found`);
    return cat;
  }




async update(id: string, updateCatDto: UpdateCatDto, ownerId: string): Promise<Cat> {
  const oldCat = await this.catModel.findById(id).lean();
  if (!oldCat) throw new NotFoundException('Cat not found');

  const updatedCat = await this.catModel.findByIdAndUpdate(id, updateCatDto, { new: true }).lean();
  if (!updatedCat) throw new NotFoundException('Cat not found');

  // Detect changes
  const changes: Record<string, { oldValue: any; newValue: any }> = {};
  for (const key of Object.keys(updateCatDto)) {
    if (oldCat[key] !== updatedCat[key]) {
      changes[key] = { oldValue: oldCat[key], newValue: updatedCat[key] };
    }
  }

  // Fetch Owner name safely
  let changedByName = 'unknown';
  if (ownerId && isValidObjectId(ownerId)) {
    const owner = await this.ownerModel.findById(ownerId).lean();
    if (owner && owner.name) changedByName = owner.name;
  }

  // Save detailed audit log
  if (Object.keys(changes).length > 0) {
    await this.auditService.logChange('Cat', id, changedByName, changes);
  }

  return updatedCat as Cat;
}



  /** Remove a Cat by ID */
  async remove(id: string): Promise<Cat | null> {
    if (!id.match(/^[0-9a-fA-F]{24}$/)) throw new BadRequestException('Invalid ID format');

    const deletedCat = await this.catModel.findByIdAndDelete(id).exec();
    if (!deletedCat) throw new NotFoundException(`Cat with ID ${id} not found`);

    return deletedCat;
  }
}
