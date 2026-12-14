import dotenv from "dotenv";
import mongoose from "mongoose";
import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

dotenv.config();

const APPLY_CHANGES = process.argv.includes("--apply");

async function migrateAppointmentOwners() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to server/.env first.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const unassignedAppointments = await Appointment.find({
    $or: [{ user: { $exists: false } }, { user: null }],
  }).select("_id patientEmail");

  const users = await User.find({}).select("_id email");
  const usersByEmail = new Map(
    users.map((user) => [user.email.trim().toLowerCase(), user._id])
  );

  let matched = 0;
  let unmatched = 0;

  for (const appointment of unassignedAppointments) {
    const email = (appointment.patientEmail || "").trim().toLowerCase();
    const ownerId = usersByEmail.get(email);

    if (!ownerId) {
      unmatched += 1;
      console.log(
        `No matching account for legacy appointment ${appointment._id} (${email || "no email"}).`
      );
      continue;
    }

    matched += 1;

    if (APPLY_CHANGES) {
      // Update only unassigned records. Existing owners are never overwritten.
      await Appointment.updateOne(
        {
          _id: appointment._id,
          $or: [{ user: { $exists: false } }, { user: null }],
        },
        { $set: { user: ownerId } }
      );
    } else {
      console.log(
        `Would assign appointment ${appointment._id} to account ${ownerId}.`
      );
    }
  }

  console.log("\nAppointment ownership migration summary");
  console.log(`Unassigned records checked: ${unassignedAppointments.length}`);
  console.log(`Exact email matches: ${matched}`);
  console.log(`No matching registered account: ${unmatched}`);

  if (APPLY_CHANGES) {
    console.log("Changes applied. No appointment documents were deleted.");
  } else {
    console.log(
      "DRY RUN ONLY: no records changed. Back up the database, then rerun with --apply to save exact email matches."
    );
  }
}

try {
  await migrateAppointmentOwners();
} catch (error) {
  console.error("Appointment ownership migration failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
