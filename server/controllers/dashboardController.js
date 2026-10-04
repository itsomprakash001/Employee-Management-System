
import User from "../models/User.js";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Salary from "../models/Salary.js";
import Leave from "../models/Leave.js";

import { canManageRole } from "../utils/roleHierarchy.js";

export const getDashboard = async (req, res) => {
  try {
    const companyId = req.user.companyId;
    const actorRole = req.user.role;
    const actorUserId = req.user._id;

    const companyUsers = await User.find({
      companyId,
    })
      .select("_id role")
      .lean();

    const accessibleUserIds = companyUsers
      .filter((user) => {
        if (
          user._id.toString() ===
          actorUserId.toString()
        ) {
          return true;
        }

        return canManageRole(
          actorRole,
          user.role
        );
      })
      .map((user) => user._id);

    const accessibleEmployees = await Employee.find({
      companyId,
      userId: {
        $in: accessibleUserIds,
      },
    })
      .select("_id")
      .lean();

    const accessibleEmployeeIds =
      accessibleEmployees.map(
        (employee) => employee._id
      );

    const [
      totalEmployees,
      totalDepartments,
      salaryStats,
      leaveStats,
    ] = await Promise.all([
      Employee.countDocuments({
        companyId,
        userId: {
          $in: accessibleUserIds,
        },
      }),

      Department.countDocuments({
        companyId,
      }),

      Salary.aggregate([
        {
          $match: {
            companyId,
            employeeId: {
              $in: accessibleEmployeeIds,
            },
          },
        },
        {
          $group: {
            _id: null,
            totalSalaryRecords: {
              $sum: 1,
            },
            totalSalaryPaid: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", "Paid"],
                  },
                  "$netSalary",
                  0,
                ],
              },
            },
          },
        },
      ]),

      Leave.aggregate([
        {
          $match: {
            companyId,
            employeeId: {
              $in: accessibleEmployeeIds,
            },
          },
        },
        {
          $group: {
            _id: null,
            totalLeaves: {
              $sum: 1,
            },
            approvedLeaves: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", "Approved"],
                  },
                  1,
                  0,
                ],
              },
            },
            pendingLeaves: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", "Pending"],
                  },
                  1,
                  0,
                ],
              },
            },
            rejectedLeaves: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", "Rejected"],
                  },
                  1,
                  0,
                ],
              },
            },
          },
        },
      ]),
    ]);

    const totalSalaryRecords =
      salaryStats[0]?.totalSalaryRecords || 0;

    const totalSalaryPaid =
      salaryStats[0]?.totalSalaryPaid || 0;

    const totalLeaves =
      leaveStats[0]?.totalLeaves || 0;

    const approvedLeaves =
      leaveStats[0]?.approvedLeaves || 0;

    const pendingLeaves =
      leaveStats[0]?.pendingLeaves || 0;

    const rejectedLeaves =
      leaveStats[0]?.rejectedLeaves || 0;

    return res.status(200).json({
      success: true,
      dashboard: {
        totalEmployees,
        totalDepartments,
        totalSalaryRecords,
        totalLeaves,
        approvedLeaves,
        pendingLeaves,
        rejectedLeaves,
        totalSalaryPaid,
      },
    });
  } catch (error) {
    console.error(
      "Dashboard Error:",
      error
    );

    return res.status(500).json({
      success: false,
      error: "Failed to fetch dashboard data",
    });
  }
};



