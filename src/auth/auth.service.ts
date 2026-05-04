import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto, LoginUserDto } from './dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from "bcrypt";
import { User } from './entities/user.entity';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtServices: JwtService
  ){}
  async create(createUserDto: CreateUserDto) {
    try {
      const {password, ...userData} = createUserDto;
      const user = this.userRepository.create({
        ...userData,
        password: bcrypt.hashSync(password, 10)
      });
      await this.userRepository.save(user);
      const {password: _, ...rest} = user;
      return {
      ...rest,
      token: this.getJwtoken({email: rest.email}),
    };
    } catch (error) {
      this.handleDBError(error);
    }
  }

  async login(loginUserDto: LoginUserDto){
    const {password, email} = loginUserDto;
    const user = await this.userRepository.findOne({
      where:{email},
      select:{email:true, password:true}
    });
    if (!user) {
      throw new UnauthorizedException("Credentials are not valid (email)")
    }
    if (!bcrypt.compareSync(password, user.password)) {
      throw new UnauthorizedException("Credentials are not valid (password)")
    }
    return {
      ...user,
      token: this.getJwtoken({email: user.email}),
    };
  }

  private getJwtoken(payload: JwtPayload){
    const token = this.jwtServices.sign(payload);
    return token;
  }

  private handleDBError (error:any): never {
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }    
    console.log(error);
    throw new InternalServerErrorException('Please check server logs');
  }
}
