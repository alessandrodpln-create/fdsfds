import { createServerFn } from "@tanstack/react-start";
import { appointmentSchema, type AppointmentFormValues } from "@/lib/appointment.schema";

export interface SubmitAppointmentResult {
  id: string;
  createdAt: string;
}

export const submitAppointmentRequest = createServerFn({ method: "POST" })
  .inputValidator((input: AppointmentFormValues) => appointmentSchema.parse(input))
  .handler(async ({ data }): Promise<SubmitAppointmentResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("appointment_requests")
      .insert({
        full_name: data.fullName,
        phone: data.phone,
        vehicle_type: data.vehicleType,
        problem_description: data.problemDescription,
        preferred_availability: data.preferredAvailability,
      })
      .select("id, created_at")
      .single();

    if (error || !inserted) {
      console.error("[submitAppointmentRequest] insert failed:", error?.message);
      throw new Error(
        "Impossible d'enregistrer votre demande pour le moment. Vous pouvez nous appeler au 071 40 10 97.",
      );
    }

    return {
      id: inserted.id,
      createdAt: inserted.created_at,
    };
  });