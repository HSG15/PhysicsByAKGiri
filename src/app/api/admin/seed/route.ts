import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Batch from "@/models/Batch";

const MOCK_BATCHES = [
    {
        id: "plus2-1st-year",
        name: "+2 1st Year (XI)",
        description: "Physics fundamentals for 11th grade students.",
        year: "2025-26",
        topics: [
            {
                id: "units-measurements",
                title: "Units and Measurements",
                description: "Systems of units, fundamental and derived units.",
                resources: [
                    {
                        title: "Chapter 1 Full Notes",
                        type: "note",
                        url: "#",
                        isImportant: true,
                        createdAt: new Date("2025-01-10"),
                    },
                ],
            },
            {
                id: "kinematics",
                title: "Kinematics",
                description: "Motion in a straight line and plane.",
                resources: [],
            },
        ],
    },
    {
        id: "plus2-2nd-year",
        name: "+2 2nd Year (XII)",
        description: "Advanced Physics concepts for 12th grade board exams.",
        year: "2025-26",
        topics: [
            {
                id: "electrostatics",
                title: "Electrostatics",
                description: "Electric charges and fields, potential and capacitance.",
                resources: [
                    {
                        title: "Electrostatics Question Bank",
                        type: "question_bank",
                        url: "#",
                        isImportant: true,
                        createdAt: new Date("2025-01-15"),
                    },
                    {
                        title: "Gauss Law Derivations",
                        type: "note",
                        url: "#",
                        createdAt: new Date("2025-01-20"),
                    },
                ],
            },
            {
                id: "optics",
                title: "Ray Optics",
                description: "Reflection, refraction, and optical instruments.",
                resources: [],
            },
            {
                id: "dual-nature",
                title: "Dual Nature of Radiation",
                description: "Photoelectric effect and matter waves.",
                resources: [],
            },
        ],
    },
    {
        id: "plus3-1st-year",
        name: "+3 1st Year (B.Sc)",
        description: "Mechanics and Mathematical Physics.",
        year: "2025-26",
        topics: [],
    },
];

export async function POST() {
    try {
        await dbConnect();

        // Clear existing batches to avoid duplicates
        await Batch.deleteMany({});

        // Insert mock data
        await Batch.insertMany(MOCK_BATCHES);

        return NextResponse.json({ message: "Database seeded successfully" });
    } catch (error) {
        console.error("Seeding error:", error);
        return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
    }
}
