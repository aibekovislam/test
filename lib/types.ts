export type AppointmentStatus = "Пришел" | "Ожидает" | "Отменен" | "Запланирован";

export type AppointmentType = "Лечение" | "Консультация" | "Диагностика";

export type Appointment = {
  id: string;
  doctor: string;
  specialty: string;
  timeStart: string;
  timeEnd: string;
  patient: string;
  phone: string;
  status: AppointmentStatus;
  type: AppointmentType;
  comment?: string;
};

export type Doctor = {
  id: string;
  doctor: string;
  specialty: string;
};
