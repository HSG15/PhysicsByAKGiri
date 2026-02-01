const dbConnect = require('./src/lib/db').default;
const Batch = require('./src/models/Batch').default;

require('dotenv').config({ path: '.env.local' });

async function inspect() {
    try {
        await dbConnect();
        const batches = await Batch.find({}).lean();
        console.log(JSON.stringify(batches, null, 2));
    } catch (e) {
        console.error(e);
    }
    process.exit();
}

inspect();
