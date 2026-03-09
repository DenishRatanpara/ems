import React, { useState, useEffect } from "react";
import {
  UsersIcon,
  Building2Icon,
  CalendarClockIcon,
  WalletIcon,
  SettingsIcon,
} from "lucide-react";
import api from "../../../api";

const AdminSummery = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    pendingLeaves: 0,
    monthlySalaryPaid: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/admin/stats", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setStats(res.data);
      } catch {
        setStats({ totalEmployees: 0, totalDepartments: 0, pendingLeaves: 0, monthlySalaryPaid: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: "Total Employees", value: stats.totalEmployees, icon: <UsersIcon size={28} />, bg: "bg-indigo-500" },
    { title: "Departments", value: stats.totalDepartments, icon: <Building2Icon size={28} />, bg: "bg-green-500" },
    { title: "Pending Leaves", value: stats.pendingLeaves, icon: <CalendarClockIcon size={28} />, bg: "bg-yellow-500" },
    {
      title: "Monthly Salary Paid",
      value: stats.monthlySalaryPaid >= 100000 ? `₹${(stats.monthlySalaryPaid / 100000).toFixed(1)}L` : `₹${stats.monthlySalaryPaid?.toLocaleString() || 0}`,
      icon: <WalletIcon size={28} />,
      bg: "bg-purple-500",
    },
  ];

  if (loading) {
    return (
      <div className="p-4 flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h1>

      <div className="flex flex-wrap gap-6">
        {statCards.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
          >
            <div className={`p-3 rounded-full text-white ${item.bg}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                {item.value}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminSummery;
