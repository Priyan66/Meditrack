// This is the secure API endpoint for BOTH creating AND fetching health records.
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

// --- NEW FUNCTION: To GET all health records for the logged-in user ---
export async function GET() {
  // --- SECURITY FIRST ---
  const session = await getServerSession(authOptions);
  if (!session || !session.user || !session.user.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    // --- FETCH FROM DATABASE ---
    // Find all health records where the author's email matches the session email.
    const healthRecords = await prisma.healthRecord.findMany({
      where: {
        author: {
          email: session.user.email,
        },
      },
      // We order the records by date, with the newest one first.
      orderBy: {
        createdAt: 'desc',
      },
    });

    // --- SUCCESS RESPONSE ---
    return NextResponse.json(healthRecords, { status: 200 }); // 200 means "OK"

  } catch (error) {
    console.error('HEALTH_RECORD_GET_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}


// --- EXISTING FUNCTION: To POST a new health record (No changes here) ---
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || !session.user.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { ...data } = body;
    const currentUser = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!currentUser) { return NextResponse.json({ message: 'User not found' }, { status: 404 }); }

    const newHealthRecord = await prisma.healthRecord.create({
      data: {
        bloodPressureSystolic: data.bloodPressureSystolic ? parseInt(data.bloodPressureSystolic) : null,
        bloodPressureDiastolic: data.bloodPressureDiastolic ? parseInt(data.bloodPressureDiastolic) : null,
        heartRate: data.heartRate ? parseInt(data.heartRate) : null,
        bodyTemperature: data.bodyTemperature ? parseFloat(data.bodyTemperature) : null,
        bloodSugar: data.bloodSugar ? parseInt(data.bloodSugar) : null,
        symptoms: data.symptoms,
        notes: data.notes,
        authorId: currentUser.id,
      },
    });
    return NextResponse.json(newHealthRecord, { status: 201 });
  } catch (error) {
    console.error('HEALTH_RECORD_POST_ERROR', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}