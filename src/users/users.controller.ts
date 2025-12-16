import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
constructor(private readonly usersService: UsersService) {}
@Get()
getUsers() {
return this.usersService.findAll();
}
@Get(':id')
getUser(@Param('id') id: string) {
return this.usersService.findOne(+id);
}
}
