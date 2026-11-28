// Datos de ejemplo de Urban Steps. Edita las rutinas en este archivo.
const students = [
  {
    name: "Hazell", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 7 repeticiones", "Mantén el cuerpo alineado; puedes apoyar las rodillas si hace falta."],
      ["Plancha", "1 minuto y 35 segundos", "Apoya antebrazos y puntas de los pies, sin hundir la cintura."],
      ["Abdominales", "2 series de 26 repeticiones", "Sube solo hasta donde puedas mantener el control."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén la espalda apoyada y las rodillas alineadas."],
      ["Saltos", "3 series de 17 repeticiones", "Aterriza suavemente con las rodillas flexionadas."]
    ]
  },
  {
    name: "Salome", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 5 repeticiones", "Mantén el cuerpo alineado y controla la bajada."],
      ["Plancha", "1 minuto y 5 segundos", "Evita hundir la espalda; descansa si pierdes la postura."],
      ["Abdominales", "27 repeticiones", "Realiza el movimiento sin tirar del cuello."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén una posición cómoda y estable."],
      ["Saltos", "3 series de 12 repeticiones", "Aterriza suave y con control."]
    ]
  },
  {
    name: "Juan", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 5 repeticiones", "Mantén el cuerpo alineado y controla la bajada."],
      ["Plancha", "1 minuto y 5 segundos", "Evita hundir la espalda; descansa si pierdes la postura."],
      ["Abdominales", "27 repeticiones", "Realiza el movimiento sin tirar del cuello."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén una posición cómoda y estable."],
      ["Saltos", "3 series de 12 repeticiones", "Aterriza suave y con control."]
    ]
  },
  {
    name: "Kelani", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Plancha", "45 segundos", "Mantén el abdomen activo y la espalda alineada."],
      ["Abdominales", "17 repeticiones", "Haz cada repetición sin forzar el cuello."],
      ["Sentadilla", "45 segundos", "Baja hasta una posición cómoda, con rodillas alineadas."],
      ["Saltos", "2 series de 12 repeticiones", "Aterriza suavemente y recupera el equilibrio."]
    ]
  },
  {
    name: "Jonathan", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 9 repeticiones", "Mantén el cuerpo alineado; prioriza la técnica."],
      ["Plancha", "1 minuto y 35 segundos", "Mantén la espalda neutra y descansa si pierdes la postura."],
      ["Abdominales", "2 series de 20 repeticiones", "Controla el movimiento; no tires del cuello."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén una posición estable y cómoda."],
      ["Saltos", "3 series de 22 repeticiones", "Aterriza suave, con las rodillas flexionadas."]
    ]
  },
  {
    name: "Miguel", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 9 repeticiones", "Mantén el cuerpo alineado; prioriza la técnica."],
      ["Plancha", "1 minuto y 35 segundos", "Mantén la espalda neutra y descansa si pierdes la postura."],
      ["Abdominales", "2 series de 20 repeticiones", "Controla el movimiento; no tires del cuello."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén una posición estable y cómoda."],
      ["Saltos", "3 series de 22 repeticiones", "Aterriza suave, con las rodillas flexionadas."]
    ]
  },
  {
    name: "Sofia", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 7 repeticiones", "Mantén el cuerpo alineado y controla la bajada."],
      ["Plancha", "1 minuto y 5 segundos", "Evita hundir la espalda; descansa si pierdes la postura."],
      ["Abdominales", "2 series de 26 repeticiones", "Realiza el movimiento sin tirar del cuello."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén una posición cómoda y estable."],
      ["Saltos", "3 series de 17 repeticiones", "Aterriza suave y con control."]
    ]
  },
  {
    name: "Felipe", group: "Iniciación infantil", warmup: "3–5 minutos", frequency: "Juego activo, con pausas y supervisión",
    exercises: [
      ["Flexiones contra la pared", "5 repeticiones", "Manos a la altura del pecho; acerca y aleja el cuerpo de la pared."],
      ["Plancha", "5–8 segundos", "Solo si puede mantener una postura cómoda; detenerse antes de fatigarse."],
      ["Encogimientos abdominales suaves", "5 repeticiones", "Movimiento pequeño y cómodo, sin tirar del cuello."],
      ["Sentadillas", "8 repeticiones", "Como sentarse y levantarse de una silla imaginaria."],
      ["Saltos pequeños", "5 repeticiones", "Saltar con ambos pies y aterrizar suavemente."],
      ["Equilibrio en un pie", "5 segundos por pierna", "Puede apoyarse cerca de una pared o de un adulto."]
    ]
  },
  {
    name: "Isaac", group: "Iniciación infantil", warmup: "3–5 minutos", frequency: "Juego activo, con pausas y supervisión",
    exercises: [
      ["Flexiones contra la pared", "6 repeticiones", "Manos a la altura del pecho; acerca y aleja el cuerpo de la pared."],
      ["Plancha", "8 segundos", "Solo si puede mantener una postura cómoda; detenerse antes de fatigarse."],
      ["Encogimientos abdominales suaves", "6 repeticiones", "Movimiento pequeño y cómodo, sin tirar del cuello."],
      ["Sentadillas", "8 repeticiones", "Como sentarse y levantarse de una silla imaginaria."],
      ["Saltos pequeños", "6 repeticiones", "Saltar con ambos pies y aterrizar suavemente."],
      ["Equilibrio en un pie", "5 segundos por pierna", "Puede apoyarse cerca de una pared o de un adulto."]
    ]
  },
  {
    name: "Aurora", group: "Iniciación infantil", warmup: "3–5 minutos", frequency: "Juego activo, con pausas y supervisión",
    exercises: [
      ["Flexiones contra la pared", "6 repeticiones", "Manos a la altura del pecho; acerca y aleja el cuerpo de la pared."],
      ["Plancha", "8 segundos", "Solo si puede mantener una postura cómoda; detenerse antes de fatigarse."],
      ["Encogimientos abdominales suaves", "6 repeticiones", "Movimiento pequeño y cómodo, sin tirar del cuello."],
      ["Sentadillas", "8 repeticiones", "Como sentarse y levantarse de una silla imaginaria."],
      ["Saltos pequeños", "6 repeticiones", "Saltar con ambos pies y aterrizar suavemente."],
      ["Equilibrio en un pie", "5 segundos por pierna", "Puede apoyarse cerca de una pared o de un adulto."]
    ]
  }
  ,
  {
    name: "Ashley", group: "Preparación física", warmup: "5–7 minutos", frequency: "Día por medio",
    exercises: [
      ["Flexiones de codo", "3 series de 7 repeticiones", "Mantén el cuerpo alineado; puedes apoyar las rodillas si hace falta."],
      ["Plancha", "1 minuto y 35 segundos", "Apoya antebrazos y puntas de los pies, sin hundir la cintura."],
      ["Abdominales", "2 series de 26 repeticiones", "Sube solo hasta donde puedas mantener el control."],
      ["Sentadilla estática", "1 minuto y 5 segundos", "Mantén la espalda apoyada y las rodillas alineadas."],
      ["Saltos", "3 series de 17 repeticiones", "Aterriza suavemente con las rodillas flexionadas."]
    ]
  }

];

const warmup = [
  "Caminar o trotar suavemente en el puesto",
  "Círculos controlados de brazos y hombros",
  "Movilidad suave de muñecas, cadera, rodillas y tobillos",
  "Pasos laterales y movimientos dinámicos de piernas",
  "Saltitos suaves, solo si son cómodos"
];
const cooldown = [
  "Estiramiento suave de brazos y hombros",
  "Estiramiento de espalda sin forzar",
  "Estiramiento suave de piernas y pantorrillas",
  "Respiraciones tranquilas para recuperar"
];

// Se generan búsquedas de demostraciones en YouTube, no se atribuye un video específico.
function videoSearchUrl(exerciseName) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(exerciseName + " técnica correcta ejercicio");
}
