import { describe, expect, it } from "vitest";
import { appointmentSchema } from "@/lib/appointment.schema";

const VALID_REQUEST = {
  fullName: "Marc Dupont",
  phone: "0470 12 34 56",
  vehicleType: "Peugeot 308 1.5 BlueHDi",
  problemDescription: "Grand entretien et vérification des plaquettes avant.",
  preferredAvailability: "Jeudi matin dès 08h30",
};

describe("appointmentSchema", () => {
  it("accepts a complete Belgian appointment request", () => {
    const result = appointmentSchema.safeParse(VALID_REQUEST);
    expect(result.success).toBe(true);
  });

  it("rejects empty required fields", () => {
    const result = appointmentSchema.safeParse({
      ...VALID_REQUEST,
      fullName: " ",
      vehicleType: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid phone numbers", () => {
    const result = appointmentSchema.safeParse({
      ...VALID_REQUEST,
      phone: "abc",
    });
    expect(result.success).toBe(false);
  });

  it("rejects too short problem descriptions", () => {
    const result = appointmentSchema.safeParse({
      ...VALID_REQUEST,
      problemDescription: "ok",
    });
    expect(result.success).toBe(false);
  });
});