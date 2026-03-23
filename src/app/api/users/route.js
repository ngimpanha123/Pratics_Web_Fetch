import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function GET() {
    const student = await prisma.student.findMany();

    return NextResponse.json({
        status: 200,
        message: "Students retrieved successfully",
        data: student,
    });

}

export async function POST(request) {
    try {
        const { class: className, email, enrollDate, name, phone, status } = await request.json();

        const student = await prisma.student.create({
            data: {
                class: className,
                email,
                enrollDate: new Date(enrollDate),
                name,
                phone,
                status
            }
        });

        return NextResponse.json({
            status: 201,
            message: "Student created successfully",
            data: student,
        });

    } catch (error) {
        return NextResponse.json({
            status: 500,
            payload : student,
            message: "An error occurred while creating the student",
        });
    }
}