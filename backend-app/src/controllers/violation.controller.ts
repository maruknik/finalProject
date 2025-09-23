import {Context} from "koa";
import {plainToInstance} from "class-transformer";
import {CreateViolationDto, UpdateViolationDto} from "../dtos/violation.dto";
import {validate} from "class-validator";
import {inject, injectable} from "inversify";
import {TYPES} from "../types";
import {ViolationService} from "../services/violation.service";
import {formatValidationErrors} from "../errors/format";
import {ValidationError} from "../errors/app-err";

@injectable()
export class ViolationController {

    constructor(
        @inject(TYPES.ViolationService) private violationService: ViolationService
    ) {
    }

    async create(ctx: Context) {
        const dto = plainToInstance(CreateViolationDto, ctx.request.body);
        const errors = await validate(dto);
        if (errors.length) {
            throw new ValidationError("Validation failed", formatValidationErrors(errors));
        }
        ctx.body = await this.violationService.create(dto);
        ctx.status = 201;
    }

    async findAll(ctx: Context) {
        ctx.body = await this.violationService.findAll();
    }

    async findOne(ctx: Context) {
        const id = ctx.params.id;
        ctx.body = await this.violationService.findById(id);
    }

    async findByDate(ctx: Context) {
        const date = new Date(ctx.params.date);
        if (isNaN(date.getTime())) {
            throw new ValidationError("Validation failed", [{"date": "Invalid date format"}]);
        }
        ctx.body = await this.violationService.findByDate(date);
    }

    async update(ctx: Context) {
        const id = ctx.params.id;
        const dto = plainToInstance(UpdateViolationDto, ctx.request.body);
        const errors = await validate(dto, {skipMissingProperties: true});
        if (errors.length) {
            throw new ValidationError("Validation failed", formatValidationErrors(errors));
        }
        ctx.body = await this.violationService.updateById(id, dto);
    }

    async delete(ctx: Context) {
        const id = ctx.params.id;
        await this.violationService.deleteById(id);
        ctx.status = 204;
    }
}
