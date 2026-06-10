export type Status = 'Active' | 'Inactive' | 'Pending';
export type Gender = 'Male' | 'Female' | 'Other';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';

export interface Student {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: Gender;
  dob: string;
  bloodGroup: BloodGroup;
  avatar?: string;
  department: string;
  program: string;
  batch: number;
  year: number;
  section: string;
  rollNo: string;
  gpa: number;
  attendance: number;
  status: Status;
  address: string;
  guardianName: string;
  guardianPhone: string;
  enrolledAt: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  department: string;
  credits: number;
  instructor: string;
  schedule: string;
  room: string;
  enrolled: number;
  capacity: number;
  status: 'Active' | 'Completed' | 'Upcoming';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface ExamResult {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  midterm: number;
  final: number;
  assignment: number;
  total: number;
  grade: string;
  semester: string;
}

export interface Exam {
  id: string;
  title: string;
  courseCode: string;
  courseName: string;
  date: string;
  time: string;
  duration: string;
  room: string;
  type: 'Midterm' | 'Final' | 'Quiz' | 'Assignment';
  status: 'Upcoming' | 'Ongoing' | 'Completed';
}

export interface Certificate {
  id: string;
  studentId: string;
  studentName: string;
  type: 'Merit' | 'Completion' | 'Participation' | 'Achievement';
  title: string;
  issuedAt: string;
  issuedBy: string;
  status: 'Issued' | 'Pending' | 'Revoked';
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  head: string;
  totalStudents: number;
  totalCourses: number;
  totalFaculty: number;
  established: number;
  status: 'Active' | 'Inactive';
}
