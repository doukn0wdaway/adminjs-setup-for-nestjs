import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { Database, Resource } from '@adminjs/typeorm';
import AdminJS from 'adminjs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

AdminJS.registerAdapter({
  Resource,
  Database,
});

enum Role {
  Admin = 'ADMIN',
  User = 'USER',
}

@Entity()
export class TestEntity extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'simple-enum', enum: Role, default: Role.User })
  role: Role = Role.User;
}

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'better-sqlite3',
        database: './storage.db',
        synchronize: true,
        entities: [TestEntity],
      }),
    }),
    import('@adminjs/nestjs').then(({ AdminModule }) =>
      AdminModule.createAdminAsync({
        useFactory: () => ({
          adminJsOptions: {
            rootPath: '/admin',
            resources: [TestEntity],
          },
        }),
      }),
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
