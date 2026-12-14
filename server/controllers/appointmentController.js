import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

export async function getAppointment(req, res) {
  try {
    // The user condition prevents one patient from opening another patient's ID.
    const item = await Appointment.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("doctor", "name specialty");

    if (!item) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    return res.json(item);
  } catch (error) {
    return res.status(400).json({
      message: "Invalid appointment id",
    });
  }
}

export async function getAppointments(req, res) {
  try {
    // Only return appointments owned by the authenticated account.
    const items = await Appointment.find({ user: req.user.id })
      .populate("doctor", "name specialty")
      .sort({ date: 1 });

    return res.json(items);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve appointments",
    });
  }
}

export async function createAppointment(req, res) {
  try {
    const date = new Date(req.body.date);

    if (Number.isNaN(date.getTime()) || date <= new Date()) {
      return res.status(400).json({
        message: "Appointment date must be in the future.",
      });
    }

    // Patient identity is taken from the JWT account, never from the request body.
    const patient = await User.findById(req.user.id).select("name email");

    if (!patient) {
      return res.status(401).json({
        message: "Your account could not be found. Please log in again.",
      });
    }

    const clash = await Appointment.findOne({
      doctor: req.body.doctor,
      date,
      status: { $ne: "cancelled" },
    });

    if (clash) {
      return res.status(409).json({
        message: "This doctor already has an appointment at that time.",
      });
    }

    const appointment = await Appointment.create({
      user: patient._id,
      patientName: patient.name,
      patientEmail: patient.email,
      doctor: req.body.doctor,
      date,
      reason: req.body.reason || "",
    });

    const populatedAppointment = await appointment.populate(
      "doctor",
      "name specialty"
    );

    return res.status(201).json(populatedAppointment);
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
}

export async function updateAppointment(req, res) {
  try {
    // Only date and reason can be changed by a patient.
    const updates = {};

    if (req.body.date !== undefined) {
      const date = new Date(req.body.date);

      if (Number.isNaN(date.getTime()) || date <= new Date()) {
        return res.status(400).json({
          message: "Appointment date must be in the future.",
        });
      }

      updates.date = date;
    }

    if (req.body.reason !== undefined) {
      updates.reason = req.body.reason;
    }

    const item = await Appointment.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).populate("doctor", "name specialty");

    if (!item) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    return res.json(item);
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
}

export async function deleteAppointment(req, res) {
  try {
    // A user can cancel only an appointment that belongs to their account.
    const item = await Appointment.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!item) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    return res.json({
      message: "Appointment deleted",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid appointment id",
    });
  }
}
