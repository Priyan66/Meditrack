// This API now handles BOTH fetching a doctor's patients AND linking a patient to a doctor.
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

// --- NEW FUNCTION: To PUT (update) a patient's doctor link ---
export async function PUT(request: Request) {
  // Security: Ensure the user is a logged-in PATIENT.
  const session = await getServerSession(authOptions);
  if (!session || !session.user || session.user.role !== 'PATIENT') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Get the ID of the doctor the patient selected from the request body.
    const body = await request.json();
    const { doctorId } = body;

    if (!doctorId) {
      return NextResponse.json({ message: 'Doctor ID is required' }, { status: 400 });
    }

    // Update the currently logged-in patient's record in the database.
    const updatedPatient = await prisma.user.update({
      where: {
        id: session.user.id, // Securely identify the user by their session ID.
      },
      data: {
        doctorId: doctorId, // Set the doctorId field.
      },
    });

    return NextResponse.json(updatedPatient, { status: 200 });

  } catch (error) {
    console.error('LINK_PATIENT_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// --- EXISTING FUNCTION: For a doctor to GET their patients (No changes here) ---
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || session.user.role !== 'DOCTOR') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const patients = await prisma.user.findMany({
      where: { role: 'PATIENT', doctorId: session.user.id },
      select: { id: true, firstName: true, lastName: true, email: true },
      orderBy: { lastName: 'asc' },
    });
    return NextResponse.json(patients, { status: 200 });
  } catch (error) {
    console.error('GET_PATIENTS_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}