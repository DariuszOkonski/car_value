import { Injectable } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}
}
