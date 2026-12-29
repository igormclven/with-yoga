export type ActivityCategory =
  "yoga" | "meditacion" | "movilidad" | "fuerza" | "respiracion";

export type ActivityLevel = "principiante" | "intermedio" | "todos";

export type ActivityColor =
  "hope" | "relax" | "energy" | "peace" | "verve" | "deepPurple";

export interface ActivitySlot {
  id: string;
  label: string;
  instructor: string;
  spots: number;
}

export interface Activity {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ActivityCategory;
  level: ActivityLevel;
  durationMin: number;
  color: ActivityColor;
  benefits: string[];
  slots: ActivitySlot[];
}

export const categoryLabels: Record<ActivityCategory, string> = {
  yoga: "Yoga",
  meditacion: "Meditación",
  movilidad: "Movilidad",
  fuerza: "Fuerza",
  respiracion: "Respiración",
};

export const levelLabels: Record<ActivityLevel, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  todos: "Para todos los niveles",
};

export const activityCategories: ActivityCategory[] = [
  "yoga",
  "meditacion",
  "movilidad",
  "fuerza",
  "respiracion",
];

export const activities: Activity[] = [
  {
    slug: "yoga-suave-al-amanecer",
    title: "Yoga suave al amanecer",
    summary:
      "Una secuencia lenta para despertar el cuerpo, soltar la rigidez y empezar el día con calma.",
    description:
      "Sesión pensada para primeras horas de la mañana. Trabajamos respiración, movilidad de cadera y hombros y unas pocas posturas sostenidas. No necesitas experiencia previa ni materiales: una esterilla o una manta en el suelo son suficientes.",
    category: "yoga",
    level: "principiante",
    durationMin: 30,
    color: "hope",
    benefits: [
      "Despertar el cuerpo sin prisa",
      "Mejorar la movilidad articular",
      "Practicar respiración consciente",
    ],
    slots: [
      {
        id: "lun-0730",
        label: "Lunes · 07:30",
        instructor: "Marta Ríos",
        spots: 6,
      },
      {
        id: "mie-0730",
        label: "Miércoles · 07:30",
        instructor: "Marta Ríos",
        spots: 4,
      },
      {
        id: "sab-0900",
        label: "Sábado · 09:00",
        instructor: "Marta Ríos",
        spots: 8,
      },
    ],
  },
  {
    slug: "movilidad-consciente",
    title: "Movilidad consciente",
    summary:
      "Movimientos guiados para cuello, espalda y caderas. Ideal si pasas muchas horas sentado.",
    description:
      "Una rutina breve de movilidad activa y estiramientos suaves. Alternamos rangos de movimiento controlados con pausas para notar qué zonas acumulan tensión. Puedes hacerla en casa, en la oficina o antes de entrenar.",
    category: "movilidad",
    level: "todos",
    durationMin: 25,
    color: "relax",
    benefits: [
      "Aliviar tensiones de espalda y cuello",
      "Ganar amplitud de movimiento",
      "Prevenir molestias por estar sentado",
    ],
    slots: [
      {
        id: "mar-1800",
        label: "Martes · 18:00",
        instructor: "Diego Varela",
        spots: 5,
      },
      {
        id: "jue-0800",
        label: "Jueves · 08:00",
        instructor: "Diego Varela",
        spots: 7,
      },
    ],
  },
  {
    slug: "meditacion-para-soltar",
    title: "Meditación para soltar",
    summary:
      "Quince minutos para bajar el ruido mental, dejar pasar los pensamientos y volver al presente.",
    description:
      "Práctica de atención focalizada en la respiración con una breve exploración corporal. No buscamos dejar la mente en blanco: entrenamos la habilidad de darnos cuenta y volver, sin juicio. Apta para cualquier nivel.",
    category: "meditacion",
    level: "principiante",
    durationMin: 15,
    color: "peace",
    benefits: [
      "Reducir la sensación de estrés",
      "Entrenar la atención sostenida",
      "Crear un momento de pausa diaria",
    ],
    slots: [
      {
        id: "lun-2100",
        label: "Lunes · 21:00",
        instructor: "Nuria Campos",
        spots: 10,
      },
      {
        id: "vie-2030",
        label: "Viernes · 20:30",
        instructor: "Nuria Campos",
        spots: 9,
      },
    ],
  },
  {
    slug: "fuerza-funcional",
    title: "Fuerza funcional",
    summary:
      "Circuitos breves con el propio peso corporal para ganar fuerza, estabilidad y confianza.",
    description:
      "Sesión de fuerza general con sentadillas, empujes, planchas y desplazamientos. Adaptamos las variantes a tu nivel y damos alternativas para hacerla en casa. Recomendada para quien ya tiene algo de experiencia o quiere un reto progresivo.",
    category: "fuerza",
    level: "intermedio",
    durationMin: 40,
    color: "verve",
    benefits: [
      "Fortalecer piernas y zona media",
      "Mejorar la postura y la estabilidad",
      "Aumentar la energía diaria",
    ],
    slots: [
      {
        id: "mar-0700",
        label: "Martes · 07:00",
        instructor: "Iván Serrano",
        spots: 4,
      },
      {
        id: "jue-1830",
        label: "Jueves · 18:30",
        instructor: "Iván Serrano",
        spots: 3,
      },
      {
        id: "sab-1030",
        label: "Sábado · 10:30",
        instructor: "Iván Serrano",
        spots: 6,
      },
    ],
  },
  {
    slug: "respiracion-4-7-8",
    title: "Respiración 4-7-8",
    summary:
      "Diez minutos de respiración guiada para calmar el sistema nervioso y recuperar el foco.",
    description:
      "Aprendemos y practicamos la respiración 4-7-8: inhala en cuatro tiempos, mantén en siete y exhala en ocho. Hacemos varias rondas con pausas y explicamos cómo adaptarla si te cuesta sostener la respiración. Puedes seguirla sentado o tumbado.",
    category: "respiracion",
    level: "todos",
    durationMin: 10,
    color: "energy",
    benefits: [
      "Calmar la respuesta al estrés",
      "Mejorar la concentración",
      "Dormir con más facilidad",
    ],
    slots: [
      {
        id: "lun-1230",
        label: "Lunes · 12:30",
        instructor: "Nuria Campos",
        spots: 12,
      },
      {
        id: "mie-1230",
        label: "Miércoles · 12:30",
        instructor: "Nuria Campos",
        spots: 11,
      },
      {
        id: "vie-1230",
        label: "Viernes · 12:30",
        instructor: "Nuria Campos",
        spots: 10,
      },
    ],
  },
  {
    slug: "yoga-para-dormir",
    title: "Yoga para dormir",
    summary:
      "Posturas restaurativas y respiración lenta para bajar revoluciones antes de ir a la cama.",
    description:
      "Una práctica tranquila de suelo con posturas pasivas, apoyos y transiciones lentas. Mantenemos cada postura el tiempo suficiente para que el cuerpo se suelte y terminamos con una relajación breve. Puedes usar cojines y una manta.",
    category: "yoga",
    level: "todos",
    durationMin: 35,
    color: "deepPurple",
    benefits: [
      "Favorecer el descanso nocturno",
      "Soltar la tensión acumulada del día",
      "Incorporar una rutina de cierre",
    ],
    slots: [
      {
        id: "mar-2130",
        label: "Martes · 21:30",
        instructor: "Marta Ríos",
        spots: 7,
      },
      {
        id: "jue-2130",
        label: "Jueves · 21:30",
        instructor: "Marta Ríos",
        spots: 5,
      },
      {
        id: "dom-2000",
        label: "Domingo · 20:00",
        instructor: "Marta Ríos",
        spots: 8,
      },
    ],
  },
];

export function getActivityBySlug(slug: string): Activity | undefined {
  return activities.find((activity) => activity.slug === slug);
}

export function getActivitySlugs(): string[] {
  return activities.map((activity) => activity.slug);
}
