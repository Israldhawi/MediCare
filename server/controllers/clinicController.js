
import Clinic from "../models/Clinic.js";

export async function getClinics(req, res) {
  try {
    res.json(
      await Clinic.find().sort({ name: 1 })
    );
  } catch (e) {
    res.status(500).json({
      message: "Failed to retrieve clinics",
    });
  }
}

export async function createClinic(req, res) {
  try {
    res.status(201).json(
      await Clinic.create(req.body)
    );
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

export async function updateClinic(req, res) {
  try {
    const item = await Clinic.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!item) {
      return res.status(404).json({
        message: "Clinic not found",
      });
    }

    res.json(item);
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

export async function deleteClinic(req, res) {
  try {
    const item = await Clinic.findByIdAndDelete(
      req.params.id
    );

    if (!item) {
      return res.status(404).json({
        message: "Clinic not found",
      });
    }

    res.json({
      message: "Clinic deleted",
    });
  } catch (e) {
    res.status(400).json({
      message: "Invalid clinic id",
    });
  }
}
