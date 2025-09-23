import mongoose, {Document, Types} from 'mongoose';

export interface ViolationDocument extends Document {
    _id: Types.ObjectId;
    title: string;
    description?: string;
    photoUrl: string;
    latitude?: number;
    longitude?: number;
}

const ViolationSchema = new mongoose.Schema<ViolationDocument>({
    title: {type: String, required: true},
    description: {type: String},
    photoUrl: {type: String, required: true},
    latitude: {type: Number},
    longitude: {type: Number},
}, {
    timestamps: true
});

ViolationSchema.virtual('id').get(function(){
    return this._id.toHexString();
});

export const ViolationModel = mongoose.model<ViolationDocument>('Violation', ViolationSchema);
