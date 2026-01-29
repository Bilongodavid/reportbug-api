import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/user.entity';
import { IUserRepository } from 'src/domain/repositories/user.repository';
import { UserModel, UserRole } from 'src/domain/models/user.model';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async save(userData: UserModel): Promise<UserModel> {
    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);
  }

  async findById(id: string): Promise<UserModel | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<UserModel[]> {
    return await this.userRepository.find();
  }
  async findByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  async findByRefreshToken(refreshToken: string): Promise<UserModel | null> {
    return await this.userRepository.findOne({ where: { refreshToken } });
  }

  async delete(id: string): Promise<void> {
    await this.userRepository.delete(id);
  }

  async update(userData: UserModel): Promise<UserModel> {
    await this.userRepository.update(userData.id, userData);
    return (await this.findById(userData.id)) as UserModel;
  }
}
