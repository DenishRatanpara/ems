import Employee from "../models/emp.model.js";
import departmentModel from "../models/department.model.js";
import Leave from "../models/leave.model.js";
import salaryModel from "../models/salary.model.js";

export const getAdminStats = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }
    const [totalEmployees, totalDepartments, pendingLeaves, salaryAgg] =
      await Promise.all([
        Employee.countDocuments(),
        departmentModel.countDocuments(),
        Leave.countDocuments({ status: "Pending" }),
        salaryModel.aggregate([
          {
            $match: {
              paymentDate: {
                $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                $lt: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1),
              },
            },
          },
          { $group: { _id: null, total: { $sum: "$netSalary" } } },
        ]),
      ]);

    const monthlySalaryPaid = salaryAgg[0]?.total || 0;

    res.status(200).json({
      totalEmployees,
      totalDepartments,
      pendingLeaves,
      monthlySalaryPaid: Math.round(monthlySalaryPaid),
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

export const getEmployeeStats = async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Employee access required" });
    }
    const employee = req.employee;
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const [leavesTaken, totalLeaves, salaryData] = await Promise.all([
      Leave.countDocuments({ employeeId: employee._id, status: "Approved" }),
      Leave.countDocuments({ employeeId: employee._id }),
      salaryModel
        .find({ employeeId: employee._id })
        .sort({ paymentDate: -1 })
        .limit(1)
        .lean(),
    ]);

    const ANNUAL_LEAVE_QUOTA = 20;
    const remainingLeaves = Math.max(0, ANNUAL_LEAVE_QUOTA - leavesTaken);
    const latestSalary = salaryData[0]?.netSalary || employee.salary || 0;

    res.status(200).json({
      leavesTaken,
      remainingLeaves,
      totalLeaves,
      monthlySalary: latestSalary,
      attendance: "95%", // Placeholder - no attendance model
      projectsAssigned: 0, // Placeholder
      performanceRating: "-", // Placeholder
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
