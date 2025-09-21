import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { OwnerService } from './owners.service';
import { Owner } from '../Owners/schemas/owners.schema';

@Controller('owners')
export class OwnerController {
  constructor(private readonly ownerService: OwnerService) {}

  @Post()
  create(@Body() ownerData: Partial<Owner>) {
    return this.ownerService.create(ownerData);
  }

  @Get()
  findAll() {
    return this.ownerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ownerService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<Owner>) {
    return this.ownerService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ownerService.remove(id);
  }
}
