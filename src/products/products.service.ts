import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './entities/product.entity';


@Injectable()
export class ProductsService {
  private products: Product[] = [];


  create(dto: CreateProductDto) {
    const product = {
      id: this.products.length + 1,
      ...dto,
      isActive: true,
      createdAt: new Date(),
    };
    this.products.push(product);
    return product;
  }

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    return this.products.find(p => p.id === id);
  }
}

