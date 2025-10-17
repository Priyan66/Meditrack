// This is the secure API endpoint for fetching a list of all doctors.
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

// This function handles GET requests to /api/doctors
export async function GET() {
  // Security: Ensure a user is logged in to see the doctor list.
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Fetch all users from the database whose role is 'DOCTOR'.
    const doctors = await prisma.user.findMany({
      where: {
        role: 'DOCTOR',
      },
      // We only select the information necessary for the dropdown list.
      // We NEVER send back sensitive data.
      select: {
        id: true,
        firstName: true,
        lastName: true,
      },
    });

    return NextResponse.json(doctors, { status: 200 });

  } catch (error) {
    console.error('GET_DOCTORS_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}