import { z } from "zod";

const PHONE_REGEX = /^[0-9+\s().-]{8,25}$/;

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Veuillez indiquer votre nom complet (au moins 2 caractères)." })
    .max(100, { message: "Le nom ne peut pas dépasser 100 caractères." }),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, {
      message: "Veuillez entrer un numéro de téléphone valide (ex. 0470 12 34 56).",
    }),
  vehicleType: z
    .string()
    .trim()
    .min(2, { message: "Veuillez préciser votre véhicule (marque et modèle)." })
    .max(120, { message: "Le type de véhicule ne peut pas dépasser 120 caractères." }),
  problemDescription: z
    .string()
    .trim()
    .min(5, { message: "Décrivez brièvement le problème ou l'entretien souhaité." })
    .max(1500, { message: "La description ne peut pas dépasser 1500 caractères." }),
  preferredAvailability: z
    .string()
    .trim()
    .min(2, { message: "Veuillez indiquer vos disponibilités souhaitées." })
    .max(120, { message: "Les disponibilités ne peuvent pas dépasser 120 caractères." }),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;