import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Context, Next } from 'koa';
import { formatValidationErrors } from '../errors/format';
import { ValidationError } from '../errors/app-err';

export function validateDto<T extends object>(dtoClass: ClassConstructor<T>) {
  return async (ctx: Context, next: Next) => {
    const dto = plainToInstance(dtoClass, ctx.request.body);
    const errors = await validate(dto, { skipMissingProperties: false });

    if (errors.length > 0) {
      throw new ValidationError("Validation failed", formatValidationErrors(errors));
    }
    ctx.request.body = dto; // Optional: replace body with validated DTO instance
    await next();
  };
}
