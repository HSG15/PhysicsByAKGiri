import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IResource {
    _id?: mongoose.Types.ObjectId;
    title: string;
    type: 'note' | 'question_bank' | 'image';
    url: string;
    isImportant: boolean;
    createdAt: Date;
}

export interface ITopic {
    _id?: mongoose.Types.ObjectId; // Optional because Mongoose generates it
    id: string; // Slug/custom ID
    title: string;
    description?: string;
    resources: IResource[];
}

export interface IBatch extends Document {
    id: string; // Slug/custom ID
    name: string;
    description: string;
    year: string;
    topics: ITopic[];
    createdAt: Date;
    updatedAt: Date;
}

const ResourceSchema = new Schema<IResource>({
    title: { type: String, required: true },
    type: { type: String, enum: ['note', 'question_bank', 'image'], required: true },
    url: { type: String, required: true },
    isImportant: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

const TopicSchema = new Schema<ITopic>({
    id: { type: String, required: true }, // slug
    title: { type: String, required: true },
    description: { type: String },
    resources: [ResourceSchema],
});

const BatchSchema = new Schema<IBatch>({
    id: { type: String, required: true, unique: true }, // slug like 'plus2-1st-year'
    name: { type: String, required: true },
    description: { type: String },
    year: { type: String, required: true },
    topics: [TopicSchema],
}, { timestamps: true });

// Prevent overwrite in dev (hot reload)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
if (process.env.NODE_ENV !== 'production') {
    delete (mongoose.models as any).Batch;
}

const Batch: Model<IBatch> = mongoose.models.Batch || mongoose.model<IBatch>('Batch', BatchSchema);

export default Batch;
