import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { FindManyOptions, Repository } from 'typeorm';

@Injectable()
export class CategoriesService {

  constructor(
    @InjectRepository(Category) private readonly categoryRepository: Repository<Category>
  ) { }

  async create(createCategoryDto: CreateCategoryDto) {
    await this.categoryRepository.save(createCategoryDto)
    return 'Categoría creada'
  }

  findAll() {
    return this.categoryRepository.find()
  }

  async findOne(id: number, products?: string) {

    const options: FindManyOptions<Category> = {
      where: { id }
    }

    if (products === 'true') {
      options.relations = {
        products: true
      },
        options.order = {
          products: {
            id: 'DESC'
          }
        }
    }

    const category = await this.categoryRepository.findOne(options)
    if (!category) {
      throw new NotFoundException('Categoría no encontrada')
    }
    return category
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.findOne(id)
    category.name = updateCategoryDto.name
    await this.categoryRepository.save(category)
    return 'Categoría actualizada'
  }

  async remove(id: number) {
    const category = await this.findOne(id)
    await this.categoryRepository.remove(category)
    return 'Categoría eliminada'
  }
}
