import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserDocument } from '../modules/users/schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  generateToken(user: UserDocument): string {
    return this.jwtService.sign({
      sub: (user._id as object).toString(),
      email: user.email,
    });
  }
}
