import { Controller, Get, Post, Put, Delete, Body, Param, Req, BadRequestException } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat';
import { UpdateCatDto } from './dto/update-cat-dto';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Post()
  create(@Body() createCatDto: CreateCatDto) {
    return this.catsService.create(createCatDto);
  }

  @Get()
  findAll() {
    return this.catsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.catsService.findOne(id);
  }

 @Put(':id')
async update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto, @Req() req) {
  const ownerId = req.headers['owner-id'] as string; // use header for testing
  if (!ownerId) {
    throw new BadRequestException('Owner ID not found in request');
  }
  return this.catsService.update(id, updateCatDto, ownerId);
}


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.catsService.remove(id);
  }
}
