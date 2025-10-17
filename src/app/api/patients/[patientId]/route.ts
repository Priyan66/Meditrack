// This is the secure API endpoint for fetching a SINGLE patient's details and their health records.
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route'; // Adjust path to our main auth config

const prisma = new PrismaClient();

// This function handles GET requests to /api/patients/[patientId]
// The `params` object contains the dynamic parts of the URL, in this case, the patientId.
export async function GET(
  request: Request,
  { params }: { params: { patientId: string } }
) {
  // --- SECURITY FIRST ---
  // 1. Get the currently logged-in user's session.
  const session = await getServerSession(authOptions);

  // 2. Check if the user is an authenticated DOCTOR.
  if (!session || !session.user || session.user.role !== 'DOCTOR') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { patientId } = params;

    // --- AUTHORIZATION CHECK (CRITICAL) ---
    // 3. Find the requested patient in the database.
    const patient = await prisma.user.findUnique({
      where: {
        id: patientId,
        role: 'PATIENT', // Ensure the ID belongs to a patient.
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        doctorId: true, // We need to check who their doctor is.
        healthRecords: { // We also fetch all of their health records.
          orderBy: {
            createdAt: 'desc', // Newest records first.
          },
        },
      },
    });

    // 4. If the patient doesn't exist, or if their assigned doctorId does NOT match
    //    the ID of the doctor making the request, then this request is forbidden.
    if (!patient || patient.doctorId !== session.user.id) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    // --- SUCCESS RESPONSE ---
    // If all security and authorization checks pass, send back the patient's data.
    return NextResponse.json(patient, { status: 200 });

  } catch (error) {
    console.error('GET_PATIENT_DETAILS_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}