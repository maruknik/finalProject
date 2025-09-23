import {ViolationDocument, ViolationModel} from "../models/violation.schema";
import {CreateViolationDto, UpdateViolationDto} from "../dtos/violation.dto";
import {injectable} from "inversify";

@injectable()
export class ViolationRepository {

    async findAll(): Promise<ViolationDocument[]> {
        return ViolationModel.find({}, {__v: 0}).sort({ createdAt: -1 }).exec();
    }

    async findById(id: string): Promise<ViolationDocument | null> {
        return ViolationModel.findById(id, {__v: 0}).exec();
    }

    async findByDate(date: Date): Promise<ViolationDocument[]> {
        const startOfDay = new Date(date);
        startOfDay.setUTCHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setUTCHours(23, 59, 59, 999);

        return ViolationModel.find({
            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        }, {__v: 0}).sort({ createdAt: -1 }).exec();
    }

    async create(dto: CreateViolationDto): Promise<ViolationDocument> {
        const violation = new ViolationModel(dto);
        return violation.save();
    }

    async update(id: string, dto: UpdateViolationDto): Promise<ViolationDocument | null> {
        return ViolationModel.findByIdAndUpdate(id, dto, {new: true, projection: {__v: 0}}).exec();
    }

    async delete(id: string): Promise<ViolationDocument | null> {
        return ViolationModel.findByIdAndDelete(id, {projection: {__v: 0}}).exec();
    }
}
