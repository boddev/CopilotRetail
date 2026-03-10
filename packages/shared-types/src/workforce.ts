/** Individual shift within a schedule. */
export interface Shift {
  shiftId: string;
  employeeId: string;
  storeId: string;
  date: string;
  startTime: string;              // HH:mm (24-hour)
  endTime: string;
  breakDurationMinutes: number;
  role: string;
  department: string;
  status: "scheduled" | "clocked_in" | "on_break" | "clocked_out" | "no_show";
}

/** Weekly or daily schedule for a store. */
export interface Schedule {
  scheduleId: string;
  storeId: string;
  weekStartDate: string;
  weekEndDate: string;
  shifts: Shift[];
  totalScheduledHours: number;
  totalLaborCost: number;
  status: "draft" | "published" | "closed";
  publishedDate: string | null;
  createdDate: string;
  modifiedDate: string;
}

/** Labor demand forecast for scheduling. */
export interface LaborForecast {
  forecastId: string;
  storeId: string;
  date: string;
  hourOfDay: number;
  forecastedTraffic: number;
  recommendedHeadcount: number;
  scheduledHeadcount: number;
  gapHeadcount: number;
  confidence: number;              // 0-1
}

/** Employee record linked to D365 Commerce worker entity. */
export interface Employee {
  employeeId: string;
  personnelNumber: string;        // D365 personnel number
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  storeId: string;
  role: string;
  department: string;
  hireDate: string;
  hourlyRate: number;
  isFullTime: boolean;
  status: "active" | "on_leave" | "terminated";
  managerId: string | null;
  certifications: string[];
}
