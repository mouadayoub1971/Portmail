import { NextResponse } from 'next/server';

export async function GET() {
 try {
  // Test if we can access the data files
  const patientResponse = await fetch('http://localhost:3000/data/patient.json');
  const patient = await patientResponse.json();

  return NextResponse.json({
   status: 'success',
   message: 'Data loading test successful',
   patientName: patient.firstName,
  });
 } catch (error) {
  return NextResponse.json({
   status: 'error',
   message: 'Data loading failed',
   error: error instanceof Error ? error.message : 'Unknown error',
  });
 }
}
