import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import BatchModel from "@/models/Batch";

export async function GET() {
    try {
        await dbConnect();
        const batches = await BatchModel.find({}).lean();
        return NextResponse.json(batches);
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}