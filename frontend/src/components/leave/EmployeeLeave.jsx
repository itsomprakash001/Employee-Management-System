import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import API_URL from "../../api";

const EmployeeLeave = () => {
  const { id } = useParams();
  const { getToken } = useAuth();

  const [employee, setEmployee] = useState({});
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        setLoading(true);

        const token = await getToken();

        if (!token) return;

        const res = await axios.get(
          `${API_URL}/api/leave/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setLeaves(res.data.leaves || []);
          setEmployee(res.data.employee || {});
        }
      } catch (err) {
        console.log(
          "GET EMPLOYEE LEAVES ERROR:",
          err.response?.status,
          err.response?.data || err.message
        );

        alert(
          err.response?.data?.error ||
            "Unable to fetch employee leave history"
        );
      } finally {
        setLoading(false);
      }
    };

    if (getToken && id) {
      fetchLeaves();
    }
  }, [id, getToken]);

  const badgeColor = (status) => {
    if (status === "Approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
        <p className="text-sm text-gray-600">
          Loading leave history...
        </p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-50 overflow-hidden">
      <div className="h-full w-full flex flex-col p-3 overflow-hidden">

        <div className="flex items-center justify-between shrink-0 mb-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Employee Leave History
            </h1>

            <p className="text-xs text-gray-500">
              View leave records and status
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
            <p className="text-[10px] text-gray-500">
              Total Leaves
            </p>

            <p className="text-lg font-bold text-teal-600">
              {leaves.length}
            </p>
          </div>
        </div>

        <div className="shrink-0 bg-white border border-gray-200 rounded-lg shadow-sm px-4 py-3 mb-3">
          <div className="grid grid-cols-4 gap-4">

            <div className="min-w-0">
              <p className="text-[10px] text-gray-500">
                Employee Name
              </p>

              <p
                className="text-sm font-semibold text-teal-700 truncate"
                title={employee.name || "N/A"}
              >
                {employee.name || "N/A"}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] text-gray-500">
                Department
              </p>

              <p
                className="text-sm font-semibold text-teal-700 truncate"
                title={employee.department || "N/A"}
              >
                {employee.department || "N/A"}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] text-gray-500">
                Employee Code
              </p>

              <p
                className="text-sm font-semibold text-teal-700 truncate"
                title={employee.employeeCode || "N/A"}
              >
                {employee.employeeCode || "N/A"}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] text-gray-500">
                Role
              </p>

              <p
                className="text-sm font-semibold text-teal-700 capitalize truncate"
                title={employee.role || "N/A"}
              >
                {employee.role || "N/A"}
              </p>
            </div>

          </div>
        </div>

        <div className="flex-1 min-h-0 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">

          <div className="h-full w-full overflow-hidden">

            <table className="w-full table-fixed border-collapse">

              <thead className="bg-teal-600 text-white">
                <tr className="h-10">

                  <th className="w-[5%] px-2 text-center text-xs font-semibold">
                    #
                  </th>

                  <th className="w-[16%] px-2 text-center text-xs font-semibold">
                    Leave Type
                  </th>

                  <th className="w-[11%] px-2 text-center text-xs font-semibold">
                    From
                  </th>

                  <th className="w-[11%] px-2 text-center text-xs font-semibold">
                    To
                  </th>

                  <th className="w-[7%] px-2 text-center text-xs font-semibold">
                    Days
                  </th>

                  <th className="w-[35%] px-2 text-left text-xs font-semibold">
                    Reason
                  </th>

                  <th className="w-[15%] px-2 text-center text-xs font-semibold">
                    Status
                  </th>

                </tr>
              </thead>

              <tbody>

                {leaves.length > 0 ? (
                  leaves.map((leave, index) => (
                    <tr
                      key={leave._id}
                      className="h-10 border-b border-gray-100 hover:bg-gray-50"
                    >

                      <td className="px-2 text-center text-xs text-gray-600">
                        {index + 1}
                      </td>

                      <td
                        className="px-2 text-center text-xs text-gray-700 truncate"
                        title={leave.leaveType || "N/A"}
                      >
                        {leave.leaveType || "N/A"}
                      </td>

                      <td className="px-2 text-center text-xs text-gray-600">
                        {leave.fromDate
                          ? new Date(
                              leave.fromDate
                            ).toLocaleDateString("en-GB")
                          : "N/A"}
                      </td>

                      <td className="px-2 text-center text-xs text-gray-600">
                        {leave.toDate
                          ? new Date(
                              leave.toDate
                            ).toLocaleDateString("en-GB")
                          : "N/A"}
                      </td>

                      <td className="px-2 text-center text-xs font-semibold text-gray-700">
                        {leave.totalDays || 0}
                      </td>

                      <td
                        className="px-2 text-xs text-gray-600 truncate"
                        title={leave.reason || "N/A"}
                      >
                        {leave.reason || "N/A"}
                      </td>

                      <td className="px-2 text-center">

                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ${badgeColor(
                            leave.status
                          )}`}
                        >
                          {leave.status || "Pending"}
                        </span>

                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-10 text-sm text-gray-500"
                    >
                      No leave records found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
};

export default EmployeeLeave;