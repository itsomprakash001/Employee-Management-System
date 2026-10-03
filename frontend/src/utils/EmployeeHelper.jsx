import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import API_URL from "../api";

const roleHierarchy = {
  admin: 5,
  manager: 4,
  hr: 3,
  tl: 2,
  employee: 1,
};

const canManageRole = (actorRole, targetRole) => {
  return (
    roleHierarchy[actorRole] !== undefined &&
    roleHierarchy[targetRole] !== undefined &&
    roleHierarchy[actorRole] > roleHierarchy[targetRole]
  );
};

const getRoleLabel = (role) => {
  const labels = {
    admin: "CEO",
    manager: "Manager",
    hr: "HR",
    tl: "TL",
    employee: "Employee",
  };

  return labels[role] || role || "";
};

const getRoleBadgeClass = (role) => {
  const classes = {
    admin: "bg-purple-50 text-purple-700",
    manager: "bg-blue-50 text-blue-700",
    hr: "bg-pink-50 text-pink-700",
    tl: "bg-orange-50 text-orange-700",
    employee: "bg-gray-100 text-gray-600",
  };

  return classes[role] || classes.employee;
};

export const columns = [
  {
    name: "#",
    selector: (row) => row.sno,
    width: "42px",
    center: true,
  },
  {
    name: "ID",
    selector: (row) => row.employeeId,
    width: "75px",
    center: true,
  },
  {
    name: "Employee",
    cell: (row) => (
      <div className="flex items-center gap-2 min-w-0 w-full">
        <img
          src={
            row.profileImage ||
            "https://via.placeholder.com/30"
          }
          alt=""
          className="w-8 h-8 rounded-full object-cover shrink-0"
        />

        <div className="min-w-0 leading-tight">
          <p
            className="text-xs font-semibold text-gray-800 truncate"
            title={row.name}
          >
            {row.name || "N/A"}
          </p>

          <p
            className="text-[10px] text-gray-500 truncate"
            title={row.email}
          >
            {row.email || ""}
          </p>
        </div>
      </div>
    ),
    sortable: true,
    grow: 2,
    minWidth: "135px",
  },
  {
    name: "Role",
    cell: (row) => (
      <span
        className={`px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap ${getRoleBadgeClass(
          row.role
        )}`}
      >
        {getRoleLabel(row.role)}
      </span>
    ),
    sortable: true,
    width: "82px",
    center: true,
  },
  {
    name: "Dept.",
    cell: (row) => (
      <span
        className="truncate w-full text-[11px] text-gray-700"
        title={row.dep_name}
      >
        {row.dep_name || "-"}
      </span>
    ),
    sortable: true,
    grow: 1,
    minWidth: "85px",
  },
  {
    name: "Designation",
    cell: (row) => (
      <span
        className="truncate w-full text-[11px] text-gray-700"
        title={row.designation}
      >
        {row.designation || "-"}
      </span>
    ),
    sortable: true,
    grow: 1,
    minWidth: "90px",
  },
  {
    name: "Salary",
    cell: (row) => (
      <span className="text-[11px] font-semibold text-gray-700 whitespace-nowrap">
        ₹{Number(row.salary || 0).toLocaleString("en-IN")}
      </span>
    ),
    sortable: true,
    width: "82px",
    right: true,
  },
  {
    name: "Actions",
    cell: (row) => <EmployeeButtons row={row} />,
    width: "200px",
    center: true,
  },
];

export const fetchDepartments = async (getToken) => {
  try {
    if (typeof getToken !== "function") {
      return [];
    }

    const token = await getToken();

    if (!token) {
      return [];
    }

    const response = await axios.get(
      `${API_URL}/api/department`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.success
      ? response.data.departments || []
      : [];
  } catch (error) {
    console.log(
      "FETCH DEPARTMENTS ERROR:",
      error.response?.status,
      error.response?.data || error.message
    );

    return [];
  }
};

export const fetchEmployees = async (
  getToken,
  options = {}
) => {
  try {
    if (typeof getToken !== "function") {
      return [];
    }

    const token = await getToken();

    if (!token) {
      return [];
    }

    const {
      page = 1,
      limit = 10,
      search = "",
      role = "",
      department = "",
    } = options;

    const response = await axios.get(
      `${API_URL}/api/employee`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          page,
          limit,
          ...(search.trim() && {
            search: search.trim(),
          }),
          ...(role && { role }),
          ...(department && { department }),
        },
      }
    );

    return response.data.success
      ? response.data.employees || []
      : [];
  } catch (error) {
    console.log(
      "FETCH EMPLOYEES ERROR:",
      error.response?.status,
      error.response?.data || error.message
    );

    return [];
  }
};

export const EmployeeButtons = ({ row }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isSelf =
    user?._id &&
    row?.userId &&
    user._id === row.userId;

  const canManage =
    !isSelf &&
    canManageRole(user?.role, row?.role);

  if (!isSelf && !canManage) {
    return null;
  }

  const buttonClass =
    "px-2 py-1 rounded text-[10px] font-semibold leading-none transition cursor-pointer";

  return (
    <div className="flex items-center justify-center gap-1 w-full">
      <button
        type="button"
        onClick={() =>
          navigate(
            `/admin-dashboard/employee/${row._id}`
          )
        }
        className={`${buttonClass} bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white`}
      >
        View
      </button>

      {canManage && (
        <>
          <button
            type="button"
            onClick={() =>
              navigate(
                `/admin-dashboard/employees/edit/${row._id}`
              )
            }
            className={`${buttonClass} bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white`}
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/admin-dashboard/salary-history/${row._id}`
              )
            }
            className={`${buttonClass} bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white`}
          >
            Salary
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/admin-dashboard/employee-leaves/${row._id}`
              )
            }
            className={`${buttonClass} bg-orange-50 text-orange-700 hover:bg-orange-500 hover:text-white`}
          >
            Leave
          </button>
        </>
      )}
    </div>
  );
};