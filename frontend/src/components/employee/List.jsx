import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import axios from "axios";
import { columns } from "../../utils/EmployeeHelper";
import { useAuth } from "../../context/useAuth";
import API_URL from "../../api";

const roleHierarchy = {
  admin: 5,
  manager: 4,
  hr: 3,
  tl: 2,
  employee: 1,
};

const List = () => {
  const { user, getToken } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  const [departments, setDepartments] = useState([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // =========================
  // FETCH DEPARTMENTS
  // =========================

  const fetchDepartments = async () => {
    try {
      const token = await getToken();

      if (!token) return;

      const response = await axios.get(
        `${API_URL}/api/department`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setDepartments(response.data.departments || []);
      }
    } catch (error) {
      console.log(
        "FETCH DEPARTMENTS ERROR:",
        error.response?.status,
        error.response?.data || error.message
      );
    }
  };

  // =========================
  // FETCH EMPLOYEES
  // =========================

  const fetchEmployees = async () => {
    try {
      setEmpLoading(true);

      const token = await getToken();

      if (!token) {
        console.log("CLERK TOKEN NOT FOUND");
        return;
      }

      const params = {
        page,
        limit,
      };

      if (search.trim()) {
        params.search = search.trim();
      }

      if (roleFilter) {
        params.role = roleFilter;
      }

      if (departmentFilter) {
        params.department = departmentFilter;
      }

      const response = await axios.get(
        `${API_URL}/api/employee`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params,
        }
      );

      if (response.data.success) {
        const employeeData = response.data.employees || [];

        const data = employeeData.map((emp, index) => ({
          _id: emp._id,

          userId: emp.userId,

          sno: (page - 1) * limit + index + 1,

          employeeId: emp.employeeId,

          name: emp.name,

          email: emp.email,

          role: emp.role,

          dep_name: emp.dep_name,

          designation: emp.designation,

          dob: emp.dob
            ? new Date(emp.dob).toLocaleDateString("en-IN")
            : "N/A",

          salary: emp.salary,

          profileImage: emp.profileImage,
        }));

        setEmployees(data);

        setTotalRows(
          response.data.pagination?.total || 0
        );

        setTotalPages(
          response.data.pagination?.totalPages || 0
        );
      }
    } catch (error) {
      console.log(
        "FETCH EMPLOYEES ERROR:",
        error.response?.status,
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.error ||
          "Something went wrong while fetching employees"
      );
    } finally {
      setEmpLoading(false);
    }
  };

  // =========================
  // LOAD DEPARTMENTS
  // =========================

  useEffect(() => {
    if (getToken) {
      fetchDepartments();
    }
  }, [getToken]);

  // =========================
  // LOAD EMPLOYEES
  // =========================

  useEffect(() => {
    if (getToken) {
      fetchEmployees();
    }
  }, [
    getToken,
    page,
    limit,
    search,
    roleFilter,
    departmentFilter,
  ]);

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  // =========================
  // ROLE FILTER
  // =========================

  const handleRoleChange = (e) => {
    setRoleFilter(e.target.value);
    setPage(1);
  };

  // =========================
  // DEPARTMENT FILTER
  // =========================

  const handleDepartmentChange = (e) => {
    setDepartmentFilter(e.target.value);
    setPage(1);
  };

  // =========================
  // PAGINATION
  // =========================

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handlePerRowsChange = (newLimit, newPage) => {
    setLimit(newLimit);
    setPage(newPage);
  };

  // =========================
  // AVAILABLE ROLES
  // =========================

  const availableRoles = Object.keys(roleHierarchy).filter(
    (role) => {
      if (!user?.role) return false;

      const actorLevel =
        roleHierarchy[user.role];

      const targetLevel =
        roleHierarchy[role];

      return (
        targetLevel !== undefined &&
        actorLevel !== undefined &&
        actorLevel >= targetLevel
      );
    }
  );

  // =========================
  // ADD EMPLOYEE PERMISSION
  // =========================

  const canAddEmployee =
    user &&
    ["admin", "manager", "hr", "tl"].includes(
      user.role
    );

  // =========================
  // DISPLAY ROLE
  // =========================

  const displayRole =
    user?.role === "admin"
      ? "CEO"
      : user?.role
        ? user.role.charAt(0).toUpperCase() +
          user.role.slice(1)
        : "User";

  return (
    <div
      className="
        h-full
        w-full
        min-w-0
        overflow-hidden
        bg-gray-50
        px-3
        py-3
        sm:px-4
      "
    >
      <div
        className="
          h-full
          w-full
          min-w-0
          flex
          flex-col
          overflow-hidden
        "
      >

        {/* =========================
            HEADER
        ========================= */}

        <div
          className="
            shrink-0
            flex
            items-center
            justify-between
            gap-3
            mb-3
          "
        >
          <div className="min-w-0">

            <h1
              className="
                text-xl
                sm:text-2xl
                font-bold
                text-gray-900
                truncate
              "
            >
              Employee Management
            </h1>

            <div
              className="
                flex
                items-center
                gap-2
                mt-0.5
                text-xs
                sm:text-sm
              "
            >
              <span className="text-gray-500">
                Manage employees
              </span>

              <span className="text-gray-300">
                •
              </span>

              <span className="font-medium text-teal-600">
                {displayRole}
              </span>

              {totalRows > 0 && (
                <>
                  <span className="text-gray-300">
                    •
                  </span>

                  <span className="text-gray-500">
                    {totalRows} employees
                  </span>
                </>
              )}
            </div>
          </div>

          {canAddEmployee && (
            <Link
              to="/admin-dashboard/add-employee"
              className="
                shrink-0
                inline-flex
                items-center
                justify-center
                gap-1.5
                px-3
                sm:px-4
                py-2
                bg-teal-600
                text-white
                rounded-lg
                text-xs
                sm:text-sm
                font-semibold
                whitespace-nowrap
                hover:bg-teal-700
                transition
                shadow-sm
              "
            >
              <span className="text-base sm:text-lg leading-none">
                +
              </span>

              Add Employee
            </Link>
          )}
        </div>

        {/* =========================
            FILTER BAR
        ========================= */}

        <div
          className="
            shrink-0
            w-full
            max-w-full
            min-w-0
            bg-white
            border
            border-gray-200
            rounded-xl
            p-2.5
            mb-3
            shadow-sm
            overflow-hidden
          "
        >
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-12
              gap-2
              min-w-0
            "
          >

            {/* SEARCH */}

            <div
              className="
                relative
                min-w-0
                sm:col-span-2
                lg:col-span-6
              "
            >
              <div
                className="
                  absolute
                  inset-y-0
                  left-0
                  flex
                  items-center
                  pl-3
                  pointer-events-none
                "
              >
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
                  />
                </svg>
              </div>

              <input
                type="text"
                placeholder="Search by name, ID or email..."
                value={search}
                onChange={handleSearch}
                className="
                  w-full
                  min-w-0
                  h-9
                  pl-9
                  pr-3
                  border
                  border-gray-200
                  rounded-lg
                  text-xs
                  sm:text-sm
                  text-gray-700
                  outline-none
                  bg-gray-50
                  focus:bg-white
                  focus:border-teal-500
                  focus:ring-2
                  focus:ring-teal-100
                  transition
                "
              />
            </div>

            {/* ROLE */}

            <div
              className="
                min-w-0
                sm:col-span-1
                lg:col-span-3
              "
            >
              <select
                value={roleFilter}
                onChange={handleRoleChange}
                className="
                  w-full
                  min-w-0
                  h-9
                  px-3
                  border
                  border-gray-200
                  rounded-lg
                  text-xs
                  sm:text-sm
                  text-gray-700
                  outline-none
                  bg-gray-50
                  focus:bg-white
                  focus:border-teal-500
                  focus:ring-2
                  focus:ring-teal-100
                  transition
                "
              >
                <option value="">
                  All Roles
                </option>

                {availableRoles.map((role) => (
                  <option
                    key={role}
                    value={role}
                  >
                    {role.charAt(0).toUpperCase() +
                      role.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* DEPARTMENT */}

            <div
              className="
                min-w-0
                sm:col-span-1
                lg:col-span-3
              "
            >
              <select
                value={departmentFilter}
                onChange={
                  handleDepartmentChange
                }
                className="
                  w-full
                  min-w-0
                  h-9
                  px-3
                  border
                  border-gray-200
                  rounded-lg
                  text-xs
                  sm:text-sm
                  text-gray-700
                  outline-none
                  bg-gray-50
                  focus:bg-white
                  focus:border-teal-500
                  focus:ring-2
                  focus:ring-teal-100
                  transition
                "
              >
                <option value="">
                  All Departments
                </option>

                {departments.map(
                  (department) => (
                    <option
                      key={department._id}
                      value={department._id}
                    >
                      {department.dep_name}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>

        {/* =========================
            EMPLOYEE TABLE
        ========================= */}

        <div
          className="
            flex-1
            min-h-0
            w-full
            max-w-full
            min-w-0
            bg-white
            border
            border-gray-200
            rounded-xl
            shadow-sm
            overflow-hidden
          "
        >
          <DataTable
            columns={columns}
            data={employees}

            pagination
            paginationServer

            paginationTotalRows={
              totalRows
            }

            paginationDefaultPage={
              page
            }

            paginationPerPage={
              limit
            }

            paginationRowsPerPageOptions={[
              5,
              10,
              20,
              50,
              100,
            ]}

            onChangePage={
              handlePageChange
            }

            onChangeRowsPerPage={
              handlePerRowsChange
            }

            progressPending={
              empLoading
            }

            progressComponent={
              <div
                className="
                  py-8
                  text-sm
                  text-gray-500
                  text-center
                "
              >
                Loading employees...
              </div>
            }

            noDataComponent={
              <div
                className="
                  py-8
                  text-sm
                  text-gray-500
                  text-center
                "
              >
                No employees found
              </div>
            }

            highlightOnHover

            responsive

            fixedHeader

            fixedHeaderScrollHeight="
              calc(100vh - 260px)
            "

            customStyles={{
              tableWrapper: {
                style: {
                  width: "100%",
                  maxWidth: "100%",
                  overflowX: "hidden",
                },
              },

              table: {
                style: {
                  width: "100%",
                  maxWidth: "100%",
                  tableLayout: "fixed",
                },
              },

              headRow: {
                style: {
                  minHeight: "40px",
                  height: "40px",
                  width: "100%",
                  backgroundColor:
                    "#f8fafc",
                  borderBottom:
                    "1px solid #e5e7eb",
                },
              },

              headCells: {
                style: {
                  minWidth: "0",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow:
                    "ellipsis",
                  whiteSpace:
                    "nowrap",

                  fontSize: "11px",
                  fontWeight: "700",
                  color: "#475569",

                  paddingLeft: "7px",
                  paddingRight: "7px",
                  paddingTop: "5px",
                  paddingBottom: "5px",

                  textTransform:
                    "uppercase",

                  letterSpacing:
                    "0.02em",
                },
              },

              rows: {
                style: {
                  minHeight: "44px",
                  height: "44px",
                  width: "100%",
                  maxWidth: "100%",

                  fontSize: "12px",
                  color: "#334155",

                  borderBottom:
                    "1px solid #f1f5f9",

                  overflow: "hidden",
                },

                highlightOnHoverStyle: {
                  backgroundColor:
                    "#f0fdfa",

                  transitionDuration:
                    "0.15s",

                  transitionProperty:
                    "background-color",

                  borderBottomColor:
                    "#ccfbf1",

                  outlineStyle:
                    "none",
                },
              },

              cells: {
                style: {
                  minWidth: "0",
                  maxWidth: "100%",

                  overflow: "hidden",

                  textOverflow:
                    "ellipsis",

                  whiteSpace:
                    "nowrap",

                  paddingLeft: "7px",
                  paddingRight: "7px",
                  paddingTop: "5px",
                  paddingBottom: "5px",
                },
              },

              pagination: {
                style: {
                  minHeight: "44px",
                  height: "44px",

                  width: "100%",

                  borderTop:
                    "1px solid #e5e7eb",

                  fontSize: "11px",

                  paddingLeft: "6px",
                  paddingRight: "6px",

                  overflow: "hidden",
                },
              },
            }}
          />
        </div>

        {/* =========================
            FOOTER
        ========================= */}

        {totalRows > 0 && (
          <div
            className="
              shrink-0
              flex
              justify-end
              pt-1
            "
          >
            <span
              className="
                text-[11px]
                text-gray-400
              "
            >
              Page {page} of {totalPages}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default List;