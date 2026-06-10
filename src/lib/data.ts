import type { Student, Course, AttendanceRecord, ExamResult, Exam, Certificate, Department } from '@/types'

export const STUDENTS: Student[] = [
  { id: '1', studentId: 'STU-2021-001', firstName: 'Rafi', lastName: 'Hossain', email: 'rafi.hossain@edu.bd', phone: '01711-234567', department: 'CSE', program: 'B.Sc Engineering', year: 3, section: 'A', status: 'Active', gpa: 3.8, attendance: 94, bloodGroup: 'B+', gender: 'Male', dateOfBirth: '2002-05-14', address: 'Dhaka, Bangladesh', guardianName: 'Kamal Hossain', guardianPhone: '01911-234567', enrolledDate: '2021-01-10' },
  { id: '2', studentId: 'STU-2022-014', firstName: 'Nadia', lastName: 'Akter', email: 'nadia.akter@edu.bd', phone: '01811-345678', department: 'EEE', program: 'B.Sc Engineering', year: 2, section: 'B', status: 'Active', gpa: 3.9, attendance: 98, bloodGroup: 'A+', gender: 'Female', dateOfBirth: '2003-08-22', address: 'Chittagong, Bangladesh', guardianName: 'Jasim Akter', guardianPhone: '01711-345678', enrolledDate: '2022-01-15' },
  { id: '3', studentId: 'STU-2020-033', firstName: 'Karim', lastName: 'Islam', email: 'karim.islam@edu.bd', phone: '01611-456789', department: 'BBA', program: 'BBA', year: 4, section: 'A', status: 'Pending', gpa: 3.1, attendance: 78, bloodGroup: 'O+', gender: 'Male', dateOfBirth: '2001-11-03', address: 'Sylhet, Bangladesh', guardianName: 'Rahim Islam', guardianPhone: '01511-456789', enrolledDate: '2020-01-08' },
  { id: '4', studentId: 'STU-2023-007', firstName: 'Sadia', lastName: 'Chowdhury', email: 'sadia.c@edu.bd', phone: '01711-567890', department: 'CSE', program: 'B.Sc Engineering', year: 1, section: 'A', status: 'Active', gpa: 3.5, attendance: 90, bloodGroup: 'AB+', gender: 'Female', dateOfBirth: '2004-03-12', address: 'Rajshahi, Bangladesh', guardianName: 'Faruk Chowdhury', guardianPhone: '01811-567890', enrolledDate: '2023-01-12' },
  { id: '5', studentId: 'STU-2021-052', firstName: 'Mahfuz', lastName: 'Rahman', email: 'mahfuz.r@edu.bd', phone: '01911-678901', department: 'Civil', program: 'B.Sc Engineering', year: 3, section: 'C', status: 'Inactive', gpa: 2.8, attendance: 65, bloodGroup: 'B-', gender: 'Male', dateOfBirth: '2002-07-19', address: 'Khulna, Bangladesh', guardianName: 'Aziz Rahman', guardianPhone: '01611-678901', enrolledDate: '2021-01-10' },
  { id: '6', studentId: 'STU-2022-028', firstName: 'Tasnim', lastName: 'Khan', email: 'tasnim.khan@edu.bd', phone: '01511-789012', department: 'EEE', program: 'B.Sc Engineering', year: 2, section: 'A', status: 'Active', gpa: 3.4, attendance: 88, bloodGroup: 'O-', gender: 'Female', dateOfBirth: '2003-01-30', address: 'Barisal, Bangladesh', guardianName: 'Salim Khan', guardianPhone: '01411-789012', enrolledDate: '2022-01-15' },
  { id: '7', studentId: 'STU-2023-019', firstName: 'Arif', lastName: 'Mahmud', email: 'arif.m@edu.bd', phone: '01711-890123', department: 'BBA', program: 'BBA', year: 1, section: 'B', status: 'Active', gpa: 3.6, attendance: 92, bloodGroup: 'A-', gender: 'Male', dateOfBirth: '2004-06-08', address: 'Mymensingh, Bangladesh', guardianName: 'Jamal Mahmud', guardianPhone: '01811-890123', enrolledDate: '2023-01-12' },
  { id: '8', studentId: 'STU-2020-045', firstName: 'Fatema', lastName: 'Begum', email: 'fatema.b@edu.bd', phone: '01611-901234', department: 'Civil', program: 'B.Sc Engineering', year: 4, section: 'B', status: 'Active', gpa: 3.7, attendance: 95, bloodGroup: 'B+', gender: 'Female', dateOfBirth: '2001-09-25', address: 'Comilla, Bangladesh', guardianName: 'Abul Begum', guardianPhone: '01711-901234', enrolledDate: '2020-01-08' },
]

export const COURSES: Course[] = [
  { id: '1', code: 'CSE-301', name: 'Data Structures & Algorithms', department: 'CSE', credits: 3, instructor: 'Dr. Zahir Ahmed', enrolledStudents: 45, maxCapacity: 50, schedule: 'Sun, Tue, Thu 9:00-10:30', room: 'Room 201', status: 'Active' },
  { id: '2', code: 'CSE-401', name: 'Software Engineering', department: 'CSE', credits: 3, instructor: 'Prof. Laila Haque', enrolledStudents: 38, maxCapacity: 45, schedule: 'Mon, Wed 11:00-12:30', room: 'Room 305', status: 'Active' },
  { id: '3', code: 'EEE-201', name: 'Circuit Theory', department: 'EEE', credits: 4, instructor: 'Dr. Kamal Uddin', enrolledStudents: 40, maxCapacity: 40, schedule: 'Sun, Mon, Tue 8:00-9:00', room: 'Lab 102', status: 'Active' },
  { id: '4', code: 'BBA-301', name: 'Financial Management', department: 'BBA', credits: 3, instructor: 'Dr. Rina Parvin', enrolledStudents: 55, maxCapacity: 60, schedule: 'Tue, Thu 2:00-3:30', room: 'Room 408', status: 'Active' },
  { id: '5', code: 'CVL-201', name: 'Structural Analysis', department: 'Civil', credits: 4, instructor: 'Prof. Nasir Khan', enrolledStudents: 30, maxCapacity: 35, schedule: 'Mon, Wed, Fri 10:00-11:00', room: 'Lab 205', status: 'Active' },
  { id: '6', code: 'CSE-201', name: 'Object Oriented Programming', department: 'CSE', credits: 3, instructor: 'Ms. Shirin Akter', enrolledStudents: 48, maxCapacity: 50, schedule: 'Sun, Tue 1:00-2:30', room: 'Room 101', status: 'Inactive' },
]

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', courseId: '1', courseName: 'Data Structures', date: '2024-01-15', status: 'Present', department: 'CSE', year: 3 },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', courseId: '3', courseName: 'Circuit Theory', date: '2024-01-15', status: 'Present', department: 'EEE', year: 2 },
  { id: '3', studentId: '3', studentName: 'Karim Islam', courseId: '4', courseName: 'Financial Management', date: '2024-01-15', status: 'Absent', department: 'BBA', year: 4 },
  { id: '4', studentId: '4', studentName: 'Sadia Chowdhury', courseId: '6', courseName: 'OOP', date: '2024-01-15', status: 'Late', department: 'CSE', year: 1 },
  { id: '5', studentId: '5', studentName: 'Mahfuz Rahman', courseId: '5', courseName: 'Structural Analysis', date: '2024-01-15', status: 'Absent', department: 'Civil', year: 3 },
  { id: '6', studentId: '6', studentName: 'Tasnim Khan', courseId: '3', courseName: 'Circuit Theory', date: '2024-01-15', status: 'Present', department: 'EEE', year: 2 },
]

export const EXAM_RESULTS: ExamResult[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', courseId: '1', courseName: 'Data Structures', examType: 'Midterm', marks: 88, totalMarks: 100, grade: 'A+', semester: 'Spring', year: 2024 },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', courseId: '3', courseName: 'Circuit Theory', examType: 'Final', marks: 92, totalMarks: 100, grade: 'A+', semester: 'Spring', year: 2024 },
  { id: '3', studentId: '3', studentName: 'Karim Islam', courseId: '4', courseName: 'Financial Management', examType: 'Midterm', marks: 71, totalMarks: 100, grade: 'B+', semester: 'Spring', year: 2024 },
  { id: '4', studentId: '4', studentName: 'Sadia Chowdhury', courseId: '6', courseName: 'OOP', examType: 'Quiz', marks: 18, totalMarks: 20, grade: 'A', semester: 'Spring', year: 2024 },
  { id: '5', studentId: '5', studentName: 'Mahfuz Rahman', courseId: '5', courseName: 'Structural Analysis', examType: 'Final', marks: 65, totalMarks: 100, grade: 'B', semester: 'Spring', year: 2024 },
  { id: '6', studentId: '6', studentName: 'Tasnim Khan', courseId: '3', courseName: 'Circuit Theory', examType: 'Assignment', marks: 28, totalMarks: 30, grade: 'A+', semester: 'Spring', year: 2024 },
]

export const EXAMS: Exam[] = [
  { id: '1', title: 'Data Structures Midterm', courseId: '1', courseName: 'Data Structures & Algorithms', department: 'CSE', examType: 'Midterm', date: '2024-02-10', startTime: '09:00', endTime: '11:00', room: 'Hall A', totalMarks: 100, status: 'Upcoming', invigilator: 'Dr. Zahir Ahmed' },
  { id: '2', title: 'Circuit Theory Final', courseId: '3', courseName: 'Circuit Theory', department: 'EEE', examType: 'Final', date: '2024-02-12', startTime: '10:00', endTime: '13:00', room: 'Hall B', totalMarks: 100, status: 'Upcoming', invigilator: 'Dr. Kamal Uddin' },
  { id: '3', title: 'Financial Management Quiz', courseId: '4', courseName: 'Financial Management', department: 'BBA', examType: 'Quiz', date: '2024-01-28', startTime: '14:00', endTime: '15:00', room: 'Room 408', totalMarks: 20, status: 'Completed', invigilator: 'Dr. Rina Parvin' },
  { id: '4', title: 'Software Engineering Final', courseId: '2', courseName: 'Software Engineering', department: 'CSE', examType: 'Final', date: '2024-02-15', startTime: '09:00', endTime: '12:00', room: 'Hall A', totalMarks: 100, status: 'Upcoming', invigilator: 'Prof. Laila Haque' },
  { id: '5', title: 'Structural Analysis Midterm', courseId: '5', courseName: 'Structural Analysis', department: 'Civil', examType: 'Midterm', date: '2024-02-05', startTime: '11:00', endTime: '13:00', room: 'Hall C', totalMarks: 100, status: 'Ongoing', invigilator: 'Prof. Nasir Khan' },
]

export const CERTIFICATES: Certificate[] = [
  { id: '1', studentId: '1', studentName: 'Rafi Hossain', type: 'Merit', issuedDate: '2024-01-10', issuedBy: 'Dean Office', description: 'Academic excellence award for Spring 2023', status: 'Issued' },
  { id: '2', studentId: '2', studentName: 'Nadia Akter', type: 'Achievement', issuedDate: '2024-01-12', issuedBy: 'EEE Department', description: 'Best project award in EEE Fest 2023', status: 'Issued' },
  { id: '3', studentId: '4', studentName: 'Sadia Chowdhury', type: 'Participation', issuedDate: '2024-01-15', issuedBy: 'CSE Club', description: 'Participation in National Hackathon 2024', status: 'Pending' },
  { id: '4', studentId: '6', studentName: 'Tasnim Khan', type: 'Completion', issuedDate: '2023-12-20', issuedBy: 'Dean Office', description: 'Course completion certificate for EEE-201', status: 'Issued' },
  { id: '5', studentId: '3', studentName: 'Karim Islam', type: 'Merit', issuedDate: '2023-11-05', issuedBy: 'BBA Department', description: 'Outstanding performance in Business Plan competition', status: 'Revoked' },
]

export const DEPARTMENTS: Department[] = [
  { id: '1', code: 'CSE', name: 'Computer Science & Engineering', head: 'Prof. Dr. Anwar Hossain', totalStudents: 82, totalCourses: 24, totalFaculty: 18, established: '1990', description: 'Leading department in software and hardware education.', status: 'Active' },
  { id: '2', code: 'EEE', name: 'Electrical & Electronic Engineering', head: 'Prof. Dr. Mazeda Islam', totalStudents: 68, totalCourses: 20, totalFaculty: 15, established: '1988', description: 'Focused on power systems, electronics, and communications.', status: 'Active' },
  { id: '3', code: 'BBA', name: 'Business Administration', head: 'Dr. Sharif Uddin', totalStudents: 55, totalCourses: 18, totalFaculty: 12, established: '1995', description: 'Prepares students for leadership in business and management.', status: 'Active' },
  { id: '4', code: 'CVL', name: 'Civil Engineering', head: 'Prof. Rafiqul Islam', totalStudents: 43, totalCourses: 22, totalFaculty: 14, established: '1985', description: 'Infrastructure, construction, and environmental engineering.', status: 'Active' },
]
