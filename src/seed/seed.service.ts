import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { Product } from '../products/entities/product.entity';
import { initialData } from './data/seed-data';

@Injectable()
export class SeedService {
  constructor(private readonly producsService: ProductsService) {}

  async runSeed() {
    await this.insertNewProducts();
    return `Seed Executed`;
  }

  private async insertNewProducts() {
    await this.producsService.deleteAllProduct();
    const products = initialData.products;
    
    const insertPromises: Promise<any>[] = [];
    products.forEach((product) => {
      insertPromises.push(this.producsService.create(product));
    });
    
    await Promise.all(insertPromises);
    return true;
  }
}
