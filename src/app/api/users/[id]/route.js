import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET(_, { params }) {
  const { id } = await params;
  const user = await prisma.student.findUnique({
    where: { 
        id: +id 
    },
  });

  if(!user) {
    return new Response(JSON.stringify({ error: "User not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return NextResponse.json({
    status : 200,
    message: "User retrieved successfully",
    data: user,
  });

}

export async function DELETE(_, { params }) {
    try {
        const { id } = params;

        const studentDeleted = await prisma.student.delete({
            where: {
                id: Number(id)
            }
        });

        return NextResponse.json({
            status: 200,
            message: "User deleted successfully",
            data: studentDeleted
        });

    } catch (error) {
        // Record not found
        if (error.code === "P2025") {
            return NextResponse.json({
                status: 404,
                message: "Student not found",
            });
        }

        return NextResponse.json({
            status: 500,
            message: error.message || "Something went wrong",
        });
    }
}

export async function PUT(request, { params }) {
    try {
        const { id } = params;
        const idNum = Number(id);

        if (isNaN(idNum)) {
            return NextResponse.json({
                status: 400,
                message: "Invalid ID",
            });
        }

        const body = await request.json();
        const { class: className, email, enrollDate, name, phone, status } = body;

        // Optional date validation
        let parsedDate;
        if (enrollDate) {
            parsedDate = new Date(enrollDate);
            if (isNaN(parsedDate)) {
                return NextResponse.json({
                    status: 400,
                    message: "Invalid enrollDate",
                });
            }
        }

        const studentUpdated = await prisma.student.update({
            where: {
                id: idNum
            },
            data: {
                ...(className && { class: className }),
                ...(email && { email }),
                ...(parsedDate && { enrollDate: parsedDate }),
                ...(name && { name }),
                ...(phone && { phone }),
                ...(status && { status }),
            }
        });

        return NextResponse.json({
            status: 200,
            message: "User updated successfully",
            data: studentUpdated
        });

    } catch (error) {
        if (error.code === "P2025") {
            return NextResponse.json({
                status: 404,
                message: "Student not found",
            });
        }

        if (error.code === "P2002") {
            return NextResponse.json({
                status: 400,
                message: "Email already exists",
            });
        }

        return NextResponse.json({
            status: 500,
            message: error.message || "Something went wrong",
        });
    }
}