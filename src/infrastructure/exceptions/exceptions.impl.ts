import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import {
  IException,
  IFormatExceptionMessage,
} from 'src/domain/interfaces/exceptions.interface';

@Injectable()
export class Exceptions implements IException {
  badRequestException(data: IFormatExceptionMessage): Error {
    throw new BadRequestException(data);
  }
  internalServerErrorException(data?: IFormatExceptionMessage): Error {
    throw new InternalServerErrorException(data);
  }
  forbiddenException(data?: IFormatExceptionMessage): Error {
    throw new ForbiddenException(data);
  }
  NotFoundException(data?: IFormatExceptionMessage): Error {
    throw new NotFoundException(data);
  }
  UnauthorizedException(data?: IFormatExceptionMessage): Error {
    throw new UnauthorizedException(data);
  }
}
