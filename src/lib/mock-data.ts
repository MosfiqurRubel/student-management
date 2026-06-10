import { Student, Course, AttendanceRecord, ExamResult, Exam, Certificate, Department } from '@/types';

export const students: Student[] = [
  { id: '1', studentId: 'STU-2021-001', firstName: 'Rafi', lastName: 'Hossain', email: 'rafi.hossain@edu.bd', phone: '01711-123456', gender: 'Male', dob: '2001-05-14', bloodGroup: 'B+', department: 'CSE', program: 'B.Sc. Engineering', batch: 2021, year: 3, section: 'A', rollNo: '01', gpa: 3.8, attendance: 94, status: 'Active', address: 'Dhaka', guardianName: 'Kamal Hossain', guardianPhone: '01711-654321', enrolledAt: '2021-01-10' },
  { id: '2', studentId: 'STU-2022-014', firstName: 'Nadia', lastName: 'Akter', email: 'nadia.akter@edu.bd', phone: '01811-234567', gender: 'Female', dob: '2002-08-22', bloodGroup: 'A+', department: 'EEE', program: 'B.Sc. Engineering', batch: 2022, year: 2, section: 'B', rollNo: '14', gpa: 3.9, attendance: 98, status: 'Active', address: 'Chittagong', guardianName: 'Rafiq Akter', guardianPhone: '01811-765432', enrolledAt: '2022-01-15' },
  { id: '3', studentId: 'STU-2020-033', firstName: 'Karim', lastName: 'Islam', email: 'karim.islam@edu.bd', phone: '01911-345678', gender: 'Male', dob: '2000-03-11', bloodGroup: 'O+', department: 'BBA', program: 'BBA', batch: 2020, year: 4, section: 'A', rollNo: '33', gpa: 3.1, attendance: 78, status: 'Pending', address: 'Sylhet', guardianName: 'Rahim Islam', guardianPhone: '01911-876543', enrolledAt: '2020-01-08' },
  { id: '4', studentId: 'STU-2023-007', firstName: 'Sadia', lastName: 'Chowdhury', email: 'sadia.chowdhury@edu.bd', phone: '01611-456789', gender: 'Female', dob: '2004-03-12', bloodGroup: 'AB+', department: 'CSE', program: 'B.Sc. Engineering', batch: 2023, year: 1, section: 'C', rollNo: '07', gpa: 3.5, attendance: 90, status: 'Active', address: 'Rajshahi', guardianName: 'Faruk Chowdhury', guardianPhone: '01611-987654', enrolledAt: '2023-01-12' },
  { id: '5', studentId: 'STU-2021-052', firstName: 'Mahfuz', lastName: 'Rahman', email: 'mahfuz.rahman@edu.bd', phone: '01511-567890', gender: 'Male', dob: '2001-11-30', bloodGroup: 'B-', department: 'Civil', program: 'B.Sc. Engineering', batch: 2021, year: 3, section: 'A', rollNo: '52', gpa: 2.8, attendance: 65, status: 'Inactive', address: 'Khulna', guardianName: 'Jalal Rahman', guardianPhone: '01511-098765', enrolledAt: '2021-01-10' },
  { id: '6', studentId: 'STU-2022-028', firstName: 'Tasnim', lastName: 'Khan', email: 'tasnim.khan@edu.bd', phone: '01711-678901', gender: 'Female', dob: '2002-06-18', bloodGroup: 'A-', department: 'EEE', program: 'B.Sc. Engineering', batch: 2022, year: 2, section: 'A', rollNo: '28', gpa: 3.4, attendance: 88, status: 'Active', address: 'Barisal', guardianName: 'Habib Khan', guardianPhone: '01711-109876', enrolledAt: '2022-01-15' },
  { id: '7', studentId: 'STU-2023-019', firstName: 'Imran', lastName: 'Hossain', email: 'imran.hossain@edu.bd', phone: '01811-789012', gender: 'Male', dob: '2003-09-25', bloodGroup: 'O-', department: 'CSE', program: 'B.Sc. Engineering', batch: 2023, year: 1, section: 'B', rollNo: '19', gpa: 3.6, attendance: 92, status: 'Active', address: 'Mymensingh', guardianName: 'Siraj Hossain', guardianPhone: '01811-210987', enrolledAt: '2023-01-12' },
  { id: '8', studentId: 'STU-2020-041', firstName: 'Fariha', lastName: 'Begum', email: 'fariha.begum@edu.bd', phone: '01911-890123', gender: 'Female', dob: '2000-12-05', bloodGroup: 'B+', department: 'BBA', program: 'BBA', batch: 2020, year: 4, section: 'B', rollNo: '41', gpa: 3.7, attendance: 96, status: 'Active', address: 'Comilla', guardianName: 'Nurul Begum', guardianPhone: '01911-321098', enrolledAt: '2020-01-08' },
];

export const courses: Course[] = [
  { id: '1', code: 'CSE-301', title: 'Data Structures & Algorithms', department: 'CSE', credits: 3, instructor: 'Dr. Aminul Islam', schedule: 'Sun, Tue 10:00-11:30', room: 'Lab-A101', enrolled: 48, capacity: 50, status: 'Active' },
  { id: '2', code: 'CSE-401', title: 'Machine Learning', department: 'CSE', credits: 3, instructor: 'Dr. Shakila Haque', schedule: 'Mon, Wed 14:00-15:30', room: 'Room-B202', enrolled: 35, capacity: 40, status: 'Active' },
  { id: '3', code: 'EEE-201', title: 'Circuit Analysis', department: 'EEE', credits: 4, instructor: 'Prof. Rashid Ahmed', schedule: 'Sat, Mon 09:00-10:30', room: 'Lab-C301', enrolled: 52, capacity: 55, status: 'Active' },
  { id: '4', code: 'BBA-102', title: 'Principles of Management', department: 'BBA', credits: 3, instructor: 'Mr. Tanvir Hossain', schedule: 'Tue, Thu 11:00-12:30', room: 'Room-D101', enrolled: 60, capacity: 65, status: 'Active' },
  { id: '5', code: 'CVE-301', title: 'Structural Engineering', department: 'Civil', credits: 4, instructor: 'Dr. Kabir Ahmed', schedule: 'Wed, Sun 13:00-14:30', room: 'Lab-E201', enrolled: 30, capacity: 35, status: 'Upcoming' },
  { id: '6', code: 'CSE-201', title: 'Object Oriented Programming', department: 'CSE', credits: 3, instructor: 'Ms. Runa Akter', schedule: 'Mon, Wed 08:00-09:30', room: 'Lab-A102', enrolled: 50, capacity: 50, status: 'Completed' },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2024-03-10', status: 'Present' },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2024-03-10', status: 'Present' },
  { id: '3', studentId: '3', studentName: 'Karim Islam', courseId: '4', courseName: 'Principles of Management', date: '2024-03-10', status: 'Absent' },
  { id: '4', studentId: '4', studentName: 'Sadia Chowdhury', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2024-03-10', status: 'Late' },
  { id: '5', studentId: '5', studentName: 'Mahfuz Rahman', courseId: '5', courseName: 'Structural Engineering', date: '2024-03-10', status: 'Absent' },
  { id: '6', studentId: '6', studentName: 'Tasnim Khan', courseId: '3', courseName: 'Circuit Analysis', date: '2024-03-10', status: 'Present' },
];

export const examResults: ExamResult[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', courseCode: 'CSE-301', courseName: 'Data Structures', midterm: 38, final: 72, assignment: 18, total: 88, grade: 'A+', semester: 'Spring 2024' },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', courseCode: 'EEE-201', courseName: 'Circuit Analysis', midterm: 40, final: 75, assignment: 19, total: 92, grade: 'A+', semester: 'Spring 2024' },
  { id: '3', studentId: '3', studentName: 'Karim Islam', courseCode: 'BBA-102', courseName: 'Principles of Management', midterm: 28, final: 52, assignment: 14, total: 68, grade: 'B', semester: 'Spring 2024' },
  { id: '4', studentId: '4', studentName: 'Sadia Chowdhury', courseCode: 'CSE-301', courseName: 'Data Structures', midterm: 35, final: 68, assignment: 17, total: 82, grade: 'A', semester: 'Spring 2024' },
  { id: '5', studentId: '5', studentName: 'Mahfuz Rahman', courseCode: 'CVE-301', courseName: 'Structural Engineering', midterm: 22, final: 45, assignment: 12, total: 58, grade: 'C', semester: 'Spring 2024' },
  { id: '6', studentId: '6', studentName: 'Tasnim Khan', courseCode: 'EEE-201', courseName: 'Circuit Analysis', midterm: 36, final: 65, assignment: 16, total: 80, grade: 'A', semester: 'Spring 2024' },
];

export const exams: Exam[] = [
  { id: '1', title: 'Midterm Exam', courseCode: 'CSE-301', courseName: 'Data Structures & Algorithms', date: '2024-03-20', time: '09:00 AM', duration: '3 hours', room: 'Hall-1', type: 'Midterm', status: 'Upcoming' },
  { id: '2', title: 'Final Exam', courseCode: 'EEE-201', courseName: 'Circuit Analysis', date: '2024-03-25', time: '02:00 PM', duration: '3 hours', room: 'Hall-2', type: 'Final', status: 'Upcoming' },
  { id: '3', title: 'Quiz 1', courseCode: 'BBA-102', courseName: 'Principles of Management', date: '2024-03-12', time: '11:00 AM', duration: '1 hour', room: 'Room-D101', type: 'Quiz', status: 'Completed' },
  { id: '4', title: 'Midterm Exam', courseCode: 'CSE-401', courseName: 'Machine Learning', date: '2024-03-22', time: '10:00 AM', duration: '3 hours', room: 'Hall-3', type: 'Midterm', status: 'Upcoming' },
  { id: '5', title: 'Assignment 2', courseCode: 'CVE-301', courseName: 'Structural Engineering', date: '2024-03-15', time: '—', duration: '—', room: 'Online', type: 'Assignment', status: 'Ongoing' },
];

export const certificates: Certificate[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', type: 'Merit', title: 'Dean\'s List Award — Spring 2023', issuedAt: '2023-06-15', issuedBy: 'Dean, Faculty of Engineering', status: 'Issued' },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', type: 'Achievement', title: 'Best Student Award — EEE Department', issuedAt: '2023-12-10', issuedBy: 'Head, EEE Department', status: 'Issued' },
  { id: '3', studentId: '4', studentName: 'Sadia Chowdhury', type: 'Participation', title: 'National Hackathon 2023 — Participant', issuedAt: '2023-09-20', issuedBy: 'Event Committee', status: 'Issued' },
  { id: '4', studentId: '6', studentName: 'Tasnim Khan', type: 'Completion', title: 'Python Bootcamp Completion', issuedAt: '2024-01-05', issuedBy: 'Training Division', status: 'Pending' },
  { id: '5', studentId: '8', studentName: 'Fariha Begum', type: 'Merit', title: 'Scholarship Certificate — 2023', issuedAt: '2023-07-01', issuedBy: 'Scholarship Committee', status: 'Issued' },
];

export const departments: Department[] = [
  { id: '1', name: 'Computer Science & Engineering', shortName: 'CSE', head: 'Prof. Dr. Aminul Islam', totalStudents: 98, totalCourses: 24, totalFaculty: 18, established: 1998, status: 'Active' },
  { id: '2', name: 'Electrical & Electronic Engineering', shortName: 'EEE', head: 'Prof. Dr. Rashid Ahmed', totalStudents: 76, totalCourses: 22, totalFaculty: 15, established: 2000, status: 'Active' },
  { id: '3', name: 'Business Administration', shortName: 'BBA', head: 'Dr. Tanvir Hossain', totalStudents: 62, totalCourses: 18, totalFaculty: 12, established: 2003, status: 'Active' },
  { id: '4', name: 'Civil Engineering', shortName: 'Civil', head: 'Dr. Kabir Ahmed', totalStudents: 44, totalCourses: 20, totalFaculty: 10, established: 2005, status: 'Active' },
  { id: '5', name: 'Mechanical Engineering', shortName: 'ME', head: 'Prof. Nurul Amin', totalStudents: 38, totalCourses: 19, totalFaculty: 9, established: 2008, status: 'Active' },
];
