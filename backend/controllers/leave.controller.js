import Leave from "../models/leave.model.js";
import Employee from "../models/emp.model.js";

export const applyLeave = async (req, res) => {
  try {
    const { userId, leaveType, fromDate, toDate, reason } = req.body;

    // Check required fields
    if (!userId || !leaveType || !fromDate || !toDate) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Find employee by userId
    const employee = await Employee.findOne({ userId });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Create new leave
    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      fromDate,
      toDate,
      reason,
    });

    await newLeave.save();

    res.status(201).json({
      message: "Leave applied successfully",
      leave: newLeave,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log(error.message)
  }
};

export const updateLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }
    // Employee can only cancel (reject) their own pending leave
    if (req.user.role === "employee") {
      const employee = await Employee.findOne({ userId: req.user._id });
      if (!employee || leave.employeeId.toString() !== employee._id.toString()) {
        return res.status(403).json({ message: "Not authorized to update this leave" });
      }
      if (leave.status !== "Pending") {
        return res.status(400).json({ message: "Only pending leaves can be cancelled" });
      }
      leave.status = "Rejected";
      leave.updatedAt = new Date();
      await leave.save();
      return res.status(200).json({ message: "Leave cancelled successfully", leave });
    }
    // Admin can approve/reject
    if (req.user.role === "admin" && ["Approved", "Rejected"].includes(status)) {
      leave.status = status;
      leave.updatedAt = new Date();
      await leave.save();
      return res.status(200).json({ message: `Leave ${status.toLowerCase()} successfully`, leave });
    }
    return res.status(400).json({ message: "Invalid status" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }
    const employee = await Employee.findOne({ userId: req.user._id });
    if (req.user.role === "employee") {
      if (!employee || leave.employeeId.toString() !== employee._id.toString()) {
        return res.status(403).json({ message: "Not authorized to delete this leave" });
      }
      if (leave.status !== "Pending") {
        return res.status(400).json({ message: "Only pending leaves can be deleted" });
      }
    }
    await Leave.findByIdAndDelete(id);
    res.status(200).json({ message: "Leave deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const fetchAllLeaves = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }
    const leaves = await Leave.find()
      .populate("employeeId", "name employeeId designation")
      .sort({ appliedAt: -1 });
    res.status(200).json({ message: "Leaves fetched successfully", leaves });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

export const fetchLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({ userId: id });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found", leaves: [] });
    }
    const leaves = await Leave.find({ employeeId: employee._id })
      .populate("employeeId", "name")
      .sort({ appliedAt: -1 });
    res.status(200).json({
      message: "Leave fetch successful",
      leaves,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

