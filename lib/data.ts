import raw from "./mockData.json";
import { nanoid } from "./nanoid";
import type { Appointment, Doctor } from "./types";

type RawDoctor = {
  doctor: string;
  specialty: string;
  appointments: Array<{
    timeStart: string;
    timeEnd: string;
    patient: string;
    phone: string;
    status: Appointment["status"];
    type: Appointment["type"];
    comment?: string;
  }>;
};

const rawDoctors = raw as unknown as RawDoctor[];

export function getDoctors(): Doctor[] {
  return rawDoctors.map((d, idx) => ({
    id: String(idx + 1),
    doctor: d.doctor,
    specialty: d.specialty
  }));
}

export function getAppointmentsForDate(_isoDate: string): Appointment[] {
  return rawDoctors.flatMap((d, doctorIndex) =>
    d.appointments.map((a, apptIndex) => ({
      id: nanoid(`${doctorIndex}-${apptIndex}-${a.timeStart}-${a.patient}`),
      doctor: d.doctor,
      specialty: d.specialty,
      timeStart: a.timeStart,
      timeEnd: a.timeEnd,
      patient: a.patient,
      phone: a.phone,
      status: a.status,
      type: a.type,
      comment: a.comment
    }))
  );
}
