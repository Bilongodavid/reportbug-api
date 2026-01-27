export interface IFormatExceptionMessage {
  message: string;
  code_error?: number;
}

export interface IException {
  badRequestException(data: IFormatExceptionMessage): Error;
  internalServerErrorException(data?: IFormatExceptionMessage): Error;
  forbiddenException(data?: IFormatExceptionMessage): Error;
  NotFoundException(data?: IFormatExceptionMessage): Error;
  UnauthorizedException(data?: IFormatExceptionMessage): Error;
}
