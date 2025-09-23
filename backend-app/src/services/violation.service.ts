import {CreateViolationDto, UpdateViolationDto, ViolationResponseDto} from "../dtos/violation.dto";
import {inject, injectable} from "inversify";
import {TYPES} from "../types";
import {ViolationRepository} from "../repositories/violation.repository";
import {ViolationDocument} from "../models/violation.schema";
import {NotFoundError} from "../errors/app-err";

@injectable()
export class ViolationService {

    constructor(
        @inject(TYPES.ViolationRepository) private violationRepository: ViolationRepository
    ) {
    }

    async findAll() {
        const violations = await this.violationRepository.findAll();
        return violations.map(violation => toViolationResponseDto(violation));
    }

    async findById(id: string) {
        const violation = await this.violationRepository.findById(id);
        if (!violation) throw new NotFoundError(`Violation with id "${id}" not found`);
        return toViolationResponseDto(violation);
    }

    async findByDate(date: Date) {
        const violations = await this.violationRepository.findByDate(date);
        return violations.map(violation => toViolationResponseDto(violation));
    }

    async create(dto: CreateViolationDto) {
        const violation = await this.violationRepository.create(dto);
        return toViolationResponseDto(violation);
    }

    async updateById(id: string, dto: UpdateViolationDto) {
        const violation = await this.violationRepository.update(id, dto);
        if (!violation) throw new NotFoundError(`Violation with id "${id}" not found`);
        return toViolationResponseDto(violation);
    }

    async deleteById(id: string) {
        const violation = await this.violationRepository.delete(id);
        if (!violation) throw new NotFoundError(`Violation with id "${id}" not found`);
    }
}

function toViolationResponseDto(violation: ViolationDocument): ViolationResponseDto {
    return {
        id: violation.id,
        title: violation.title,
        description: violation.description,
        photoUrl: violation.photoUrl,
        latitude: violation.latitude,
        longitude: violation.longitude,
        createdAt: violation.createdAt,
        updatedAt: violation.updatedAt,
    };
}
