export const employees = [
  { id: 1, name: "Azizbek Karimov", email: "azizbek@company.uz", phone: "+998 90 123 4567", department: "Engineering", position: "Senior Developer", status: "active", salary: 8500000, joinDate: "2022-03-15", avatar: "AK", location: "Toshkent", manager: "Sardor Toshmatov", performance: 92 },
  { id: 2, name: "Malika Yusupova", email: "malika@company.uz", phone: "+998 91 234 5678", department: "Marketing", position: "Marketing Manager", status: "active", salary: 7200000, joinDate: "2021-07-20", avatar: "MY", location: "Toshkent", manager: "Dilnoza Xasanova", performance: 88 },
  { id: 3, name: "Jasur Rahimov", email: "jasur@company.uz", phone: "+998 93 345 6789", department: "Sales", position: "Sales Lead", status: "active", salary: 6800000, joinDate: "2023-01-10", avatar: "JR", location: "Samarqand", manager: "Bobur Mirzayev", performance: 95 },
  { id: 4, name: "Nilufar Hasanova", email: "nilufar@company.uz", phone: "+998 94 456 7890", department: "HR", position: "HR Specialist", status: "active", salary: 5500000, joinDate: "2020-11-05", avatar: "NH", location: "Toshkent", manager: "Gulnora Yusupova", performance: 85 },
  { id: 5, name: "Sardor Toshmatov", email: "sardor@company.uz", phone: "+998 95 567 8901", department: "Engineering", position: "CTO", status: "active", salary: 15000000, joinDate: "2019-05-01", avatar: "ST", location: "Toshkent", manager: "CEO", performance: 97 },
  { id: 6, name: "Dilnoza Xasanova", email: "dilnoza@company.uz", phone: "+998 97 678 9012", department: "Finance", position: "CFO", status: "active", salary: 14000000, joinDate: "2019-08-15", avatar: "DX", location: "Toshkent", manager: "CEO", performance: 94 },
  { id: 7, name: "Otabek Normatov", email: "otabek@company.uz", phone: "+998 98 789 0123", department: "Engineering", position: "Frontend Developer", status: "on_leave", salary: 6500000, joinDate: "2023-04-01", avatar: "ON", location: "Toshkent", manager: "Sardor Toshmatov", performance: 78 },
  { id: 8, name: "Zuhra Mirzayeva", email: "zuhra@company.uz", phone: "+998 99 890 1234", department: "Design", position: "UI/UX Designer", status: "active", salary: 7000000, joinDate: "2022-09-12", avatar: "ZM", location: "Buxoro", manager: "Malika Yusupova", performance: 91 },
  { id: 9, name: "Bobur Mirzayev", email: "bobur@company.uz", phone: "+998 90 901 2345", department: "Sales", position: "Sales Director", status: "active", salary: 12000000, joinDate: "2020-02-28", avatar: "BM", location: "Toshkent", manager: "CEO", performance: 93 },
  { id: 10, name: "Kamola Ergasheva", email: "kamola@company.uz", phone: "+998 91 012 3456", department: "HR", position: "HR Manager", status: "inactive", salary: 8000000, joinDate: "2021-06-14", avatar: "KE", location: "Andijon", manager: "Gulnora Yusupova", performance: 72 },
  { id: 11, name: "Firdavs Qodirov", email: "firdavs@company.uz", phone: "+998 93 123 4567", department: "Engineering", position: "Backend Developer", status: "active", salary: 7500000, joinDate: "2022-12-01", avatar: "FQ", location: "Toshkent", manager: "Sardor Toshmatov", performance: 87 },
  { id: 12, name: "Shahlo Nazarova", email: "shahlo@company.uz", phone: "+998 94 234 5678", department: "Marketing", position: "Content Writer", status: "active", salary: 4500000, joinDate: "2024-02-20", avatar: "SN", location: "Toshkent", manager: "Malika Yusupova", performance: 80 },
];

export const departments = [
  { id: 1, name: "Engineering", head: "Sardor Toshmatov", employees: 4, budget: 120000000 },
  { id: 2, name: "Marketing", head: "Malika Yusupova", employees: 2, budget: 45000000 },
  { id: 3, name: "Sales", head: "Bobur Mirzayev", employees: 2, budget: 60000000 },
  { id: 4, name: "HR", head: "Nilufar Hasanova", employees: 2, budget: 30000000 },
  { id: 5, name: "Finance", head: "Dilnoza Xasanova", employees: 1, budget: 25000000 },
  { id: 6, name: "Design", head: "Zuhra Mirzayeva", employees: 1, budget: 20000000 },
];

export const leaveRequests = [
  { id: 1, employeeId: 7, employeeName: "Otabek Normatov", type: "sick", startDate: "2024-06-24", endDate: "2024-06-28", days: 5, status: "approved", reason: "Kasallik" },
  { id: 2, employeeId: 2, employeeName: "Malika Yusupova", type: "annual", startDate: "2024-07-01", endDate: "2024-07-10", days: 10, status: "pending", reason: "Ta'til" },
  { id: 3, employeeId: 3, employeeName: "Jasur Rahimov", type: "personal", startDate: "2024-07-05", endDate: "2024-07-05", days: 1, status: "pending", reason: "Shaxsiy ish" },
  { id: 4, employeeId: 8, employeeName: "Zuhra Mirzayeva", type: "annual", startDate: "2024-08-01", endDate: "2024-08-15", days: 15, status: "pending", reason: "Yozgi ta'til" },
  { id: 5, employeeId: 1, employeeName: "Azizbek Karimov", type: "sick", startDate: "2024-06-10", endDate: "2024-06-12", days: 3, status: "approved", reason: "ARVI" },
  { id: 6, employeeId: 4, employeeName: "Nilufar Hasanova", type: "maternity", startDate: "2024-07-15", endDate: "2024-10-15", days: 90, status: "approved", reason: "Tug'ruq ta'tili" },
];

export const jobOpenings = [
  { id: 1, title: "Senior React Developer", department: "Engineering", location: "Toshkent", type: "full-time", applicants: 24, posted: "2024-06-01", deadline: "2024-07-01", status: "active", salary: "8,000,000 - 12,000,000 so'm" },
  { id: 2, title: "Product Manager", department: "Engineering", location: "Toshkent / Remote", type: "full-time", applicants: 18, posted: "2024-06-10", deadline: "2024-07-10", status: "active", salary: "10,000,000 - 15,000,000 so'm" },
  { id: 3, title: "Digital Marketing Specialist", department: "Marketing", location: "Toshkent", type: "full-time", applicants: 31, posted: "2024-05-20", deadline: "2024-06-20", status: "active", salary: "5,000,000 - 7,000,000 so'm" },
  { id: 4, title: "Sales Representative", department: "Sales", location: "Samarqand", type: "full-time", applicants: 45, posted: "2024-06-15", deadline: "2024-07-15", status: "active", salary: "4,000,000 + bonus" },
  { id: 5, title: "UI/UX Designer", department: "Design", location: "Remote", type: "contract", applicants: 12, posted: "2024-06-18", deadline: "2024-07-18", status: "active", salary: "6,000,000 - 9,000,000 so'm" },
  { id: 6, title: "DevOps Engineer", department: "Engineering", location: "Toshkent", type: "full-time", applicants: 8, posted: "2024-06-20", deadline: "2024-07-20", status: "active", salary: "9,000,000 - 13,000,000 so'm" },
];

export const attendanceData = [
  { date: "Dush", present: 10, absent: 1, late: 1 },
  { date: "Sesh", present: 11, absent: 0, late: 1 },
  { date: "Chor", present: 9, absent: 2, late: 1 },
  { date: "Pay", present: 11, absent: 0, late: 1 },
  { date: "Juma", present: 10, absent: 1, late: 1 },
];

export const salaryData = [
  { month: "Yan", amount: 85 },
  { month: "Fev", amount: 88 },
  { month: "Mar", amount: 92 },
  { month: "Apr", amount: 90 },
  { month: "May", amount: 95 },
  { month: "Iyn", amount: 98 },
];

export const performanceData = [
  { name: "Azizbek K.", score: 92, department: "Engineering" },
  { name: "Malika Y.", score: 88, department: "Marketing" },
  { name: "Jasur R.", score: 95, department: "Sales" },
  { name: "Nilufar H.", score: 85, department: "HR" },
  { name: "Sardor T.", score: 97, department: "Engineering" },
  { name: "Zuhra M.", score: 91, department: "Design" },
];

export const announcements = [
  { id: 1, title: "Q2 natijalar yig'ilishi", date: "2024-07-05", type: "meeting", priority: "high" },
  { id: 2, title: "Yangi qo'llanma: Mehnat xavfsizligi", date: "2024-07-03", type: "policy", priority: "medium" },
  { id: 3, title: "Korporativ sport maydoni ochildi", date: "2024-07-01", type: "facility", priority: "low" },
  { id: 4, title: "Ramadan munosabati bilan bonus", date: "2024-06-28", type: "payroll", priority: "high" },
];

export const recentActivity = [
  { id: 1, action: "Yangi xodim qo'shildi", person: "Firdavs Qodirov", time: "2 soat oldin", type: "hire" },
  { id: 2, action: "Ta'til so'rovi tasdiqlandi", person: "Malika Yusupova", time: "4 soat oldin", type: "leave" },
  { id: 3, action: "Ish haqi to'landi", person: "Barcha xodimlar", time: "1 kun oldin", type: "payroll" },
  { id: 4, action: "Intervyu o'tkazildi", person: "React Developer pozitsiyasi", time: "1 kun oldin", type: "recruit" },
  { id: 5, action: "Performance baholash", person: "Engineering bo'limi", time: "2 kun oldin", type: "performance" },
];
