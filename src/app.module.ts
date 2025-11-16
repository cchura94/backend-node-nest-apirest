import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './producto/entities/producto.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'postgresql',
      database: 'bd_nodenest_productos',
      entities: [Producto],
      autoLoadEntities: true,
      synchronize: true
    }),
    CategoriaModule, ProductoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
