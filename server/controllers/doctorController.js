
import Doctor from "../models/Doctor.js";

export async function getDoctors(req, res) {
  try {
    const q = req.query.search
      ? {
          $or: [
            {
              name: {
                $regex: req.query.search,
                $options: "i",
              },
            },
            {
              specialty: {
                $regex: req.query.search,
                $options: "i",
              },
            },
          ],
        }
      : {};

    res.json(
      await Doctor.find(q).sort({ name: 1 })
    );
  } catch (e) {
    res.status(500).json({
      message: "Failed to retrieve doctors",
    });
  }
}

export async function getDoctor(req, res) {
  try {
    const d = await Doctor.findById(req.params.id);

    if (!d) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json(d);
  } catch (e) {
    res.status(400).json({
      message: "Invalid doctor id",
    });
  }
}

export async function createDoctor(req, res) {
  try {
    res.status(201).json(
      await Doctor.create(req.body)
    );
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

export async function updateDoctor(req, res) {
  try {
    const d = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!d) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json(d);
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

export async function deleteDoctor(req, res) {
  try {
    const d = await Doctor.findByIdAndDelete(
      req.params.id
    );

    if (!d) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json({
      message: "Doctor deleted",
    });
  } catch (e) {
    res.status(400).json({
      message: "Invalid doctor id",
    });
  }
}
