import mongoose from 'mongoose';
import BatchModel from './src/models/Batch';
require('dotenv').config({ path: '.env.local' });

async function checkSchema() {
    try {
        console.log("Checking Schema Paths...");
        const schema = BatchModel.schema;
        // Navigate to topics -> resources -> type enum
        const typePath = schema.path('topics.schema.paths.resources.schema.paths.type');
        // Note: Nested access might be tricky depending on how Schema is constructed (subdocuments vs arrays)

        // Simpler: Try to validate a document
        const doc = new BatchModel({
            id: 'test', name: 'test', year: '2025',
            topics: [{
                id: 't1', title: 't1',
                resources: [{ title: 'r1', type: 'image', url: 'http://test.com' }]
            }]
        });

        await doc.validate();
        console.log("Validation Successful for 'image' type!");
    } catch (e) {
        console.error("Validation Failed:", e instanceof Error ? e.message : String(e));
    }
    process.exit();
}

checkSchema();
