import React, { useState, useEffect } from "react";
import {
  UserIcon,
  CalendarCheck2Icon,
  WalletIcon,
  BriefcaseIcon,
  AwardIcon,
} from "lucide-react";
import api from "../../../api";

const EmployeeSummary = () => {
  const [stats, setStats] = useState({
    leavesTaken: 0,
    remainingLeaves: 0,
    monthlySalary: 0,
    attendance: "95%",
    projectsAssigned: 0,
    performanceRating: "-",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/employee/stats", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setStats(res.data);
      } catch {
        setStats({
          leavesTaken: 0,
          remainingLeaves: 0,
          monthlySalary: 0,
          attendance: "95%",
          projectsAssigned: 0,
          performanceRating: "-",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: "My Attendance", value: stats.attendance, icon: <UserIcon size={28} />, bg: "bg-indigo-500" },
    { title: "Leaves Taken", value: stats.leavesTaken, icon: <CalendarCheck2Icon size={28} />, bg: "bg-green-500" },
    { title: "Remaining Leaves", value: stats.remainingLeaves, icon: <CalendarCheck2Icon size={28} />, bg: "bg-yellow-500" },
    {
      title: "Monthly Salary",
      value: stats.monthlySalary ? `₹${Number(stats.monthlySalary).toLocaleString()}` : "₹0",
      icon: <WalletIcon size={28} />,
      bg: "bg-purple-500",
    },
    { title: "Projects Assigned", value: stats.projectsAssigned, icon: <BriefcaseIcon size={28} />, bg: "bg-blue-500" },
    { title: "Performance Rating", value: stats.performanceRating, icon: <AwardIcon size={28} />, bg: "bg-pink-500" },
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
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Summary</h1>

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

export default EmployeeSummary;
