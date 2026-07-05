import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        const projects = await prisma.project.findMany({
            include: {client : true}
        })
        return NextResponse.json(projects)
    }catch(error){
        console.log("error fetching Data",error)
        return NextResponse.json(
            { error: "Failed to fetch new projects" },
            { status: 500 }
        );
    }
}