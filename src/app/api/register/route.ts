// This is the API endpoint for user registration.
// It handles POST requests to /api/register.

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, lastName, password, role } = body;

    if (!email || !firstName || !lastName || !password || !role) {
      // THE FIX IS HERE: We now return a JSON object for the error.
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });

    if (existingUser) {
      // THE FIX IS HERE: We now return a JSON object for the error.
      return NextResponse.json({ message: 'User with this email already exists' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        firstName,
        lastName,
        passwordHash: hashedPassword,
        role,
      },
    });

    // This part was already correct, returning JSON on success.
    return NextResponse.json({ message: 'User created successfully' }, { status: 201 });
  
  } catch (error) {
    console.error('REGISTRATION_ERROR', error);
    // THE FIX IS HERE: We now return a JSON object for the error.
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}