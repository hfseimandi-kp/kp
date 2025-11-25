import React, { useState } from "react";

// Página interactiva para explicar el procedimiento de despliegue de geomembrana y geotextil
// Orientada a Supervisores de Calidad

const sections = [
  {
    id: "intro",
    title: "Introducción y Objetivo",
    category: "General",
    content: `Este módulo resume el procedimiento PO-AT-DOC-02 para el despliegue de rollos de geomembrana bituminosa (BGM) y geotextil.

Objetivo principal:
- Asegurar que la instalación cumpla con especificaciones técnicas, recomendaciones del fabricante y controles de calidad exigidos.
- Dar una guía clara al Supervisor de Calidad sobre qué debe verificar y documentar.`,
  },
  {
    id: "clima",
    title: "Condiciones Climáticas Previas",
    category: "Previa a la instalación",
    content: `No se debe iniciar el despliegue cuando:
- Temperatura ambiente sea inferior a -20°C (incluyendo sensación térmica).
- Velocidad del viento sea igual o mayor a 40 km/h.
- Exista lluvia o nieve.

Para geotextil, el factor crítico es el viento. El Supervisor de Calidad debe registrar condiciones climáticas en el parte diario y, si corresponde, dejar evidencia fotográfica.`,
    checklist: [
      "Registro de temperatura ambiente",
      "Registro de velocidad de viento",
      "Verificación y registro de ausencia de lluvia/nieve",
      "Decisión de inicio/suspensión documentada",
    ],
  },
  {
    id: "superficie",
    title: "Superficie de Apoyo y Zanja de Anclaje",
    category: "Previa a la instalación",
    content: `Previo al despliegue, la superficie debe estar:
- Libre de rocas salientes, raíces, material punzante o vegetación.
- Sin surcos ni depresiones que generen sobre-tensiones en la geomembrana.
- En zonas rocosas, se debe colocar geotextil o membrana de sacrificio.

Zanja de anclaje:
- Hombro redondeado, sin aristas.
- Unión de la geomembrana debe ingresar al menos 50 cm dentro de la zanja.
- Dimensiones según planos y tolerancias de ET 316375-650D-GA-ET-001.
- Relleno con material fino, tamaño máximo 3" (si es estructural).`,
    checklist: [
      "Inspección visual de limpieza de superficie",
      "Control de ausencia de elementos punzantes",
      "Verificación de uso de geotextil/membrana de sacrificio en zonas rocosas",
      "Revisión de geometría y dimensiones de zanja de anclaje",
      "Verificación de hombro redondeado y sin material suelto",
    ],
  },
  {
    id: "equipos",
    title: "Herramientas, Equipos y Personal",
    category: "Recursos",
    content: `Antes de iniciar el despliegue se debe realizar un checklist de:
- Equipos de izaje y manipulación: manipulador telescópico, hidrogrúa, excavadora con percha.
- Bolsas de arpillera con lastre suficiente para todos los rollos a desplegar.
- Equipos de soldadura aptos para BGM, calibrados según fabricante.
- Personal soldador y rodillador capacitado por fabricante (ej. Coletanche).

El Supervisor de Calidad debe confirmar certificados de equipos y registros de capacitación del personal.`,
    checklist: [
      "Certificados vigentes de equipos de izaje",
      "Disponibilidad de lastre (bolsas de arpillera) suficiente",
      "Check de calibración de equipos de soldadura",
      "Registro de capacitación de soldadores/rodilladores",
    ],
  },
  {
    id: "instalacion",
    title: "Criterios de Instalación y Orientación de Paños",
    category: "Instalación",
    content: `Criterios generales:
- Paños orientados de manera que las uniones sigan la dirección de máxima pendiente.
- En taludes más empinados que 10H:1V, paños colocados perpendicular a curvas de nivel.
- No se permiten soldaduras transversales en taludes con inclinación >10%, salvo piezas pequeñas de reparación.
- Uniones en talud deben extenderse al menos 1 m después del quiebre talud-zona plana.

Despliegue, soldadura y biselado deben completarse en el mismo día o al día siguiente para evitar pliegues y contaminación de la sangría.`,
    checklist: [
      "Verificar orientación de paños respecto a pendiente",
      "Rechazar soldaduras transversales en taludes >10% salvo reparaciones controladas",
      "Revisar extensión de costuras más allá del quiebre de talud",
      "Controlar que no queden costuras abiertas sin autorización escrita de QA",
    ],
  },
  {
    id: "soldadura",
    title: "Buenas Prácticas de Soldadura",
    category: "Soldadura",
    content: `Antes y durante la soldadura se debe:
- Barrer cuidadosamente las caras a soldar para eliminar arena y suciedad.
- Quitar el papel siliconado de protección de la banda.
- Limpiar restos de barro con esponja húmeda.
- Eliminar piedras bajo la capa inferior.
- Rodillar enérgicamente para asegurar buen contacto entre capas.
- No pisar sobre soldadura caliente.

Criterio visual: formación de cordón de betún continuo (~3 cm).`,
    checklist: [
      "Verificación de limpieza de caras a soldar",
      "Confirmar retiro de papel siliconado",
      "Revisión de ausencia de piedras debajo de la capa inferior",
      "Control visual del cordón de betún",
      "Prohibición de tránsito sobre soldadura caliente",
    ],
  },
  {
    id: "end",
    title: "Ensayos END en Soldaduras",
    category: "Control de Calidad",
    content: `Frecuencias mínimas:
- Inspección visual: 100% de las costuras.
- Ensayo de caja de vacío (ASTM D5641): 1 cada 100 m de unión.
- Tensión mecánica puntual (ASTM D4437): 100% de las costuras.
- Ultrasonido: 1 cada 150 m de unión.

Objetivo: detectar uniones con falta de fusión, fugas o discontinuidades internas. Defectos encontrados deben marcarse, repararse y reensayarse hasta quedar conformes.`,
    checklist: [
      "Registro de inspección visual de toda la costura",
      "Trazabilidad de puntos ensayados con caja de vacío",
      "Registro de tensión mecánica puntual en formularios QA",
      "Trazabilidad de ensayos de ultrasonido (ubicación y resultados)",
    ],
  },
  {
    id: "reparaciones",
    title: "Reparaciones de BGM",
    category: "Control de Calidad",
    content: `Las soldaduras no conformes y perforaciones >5 mm deben repararse con parches:
- Parches rectangulares u ovalados con bordes redondeados.
- Fabricados con el mismo material que la geomembrana.
- Dimensiones que sobrepasen al menos 20 cm alrededor del defecto.

En presencia de roca bajo la BGM:
- Golpear suavemente con maza de goma.
- Si no desciende, se debe realizar parche obligatorio.

Cada parche debe tener datos escritos: soldador, fecha, hora, número de parche, y ser registrado en formulario de reparaciones.`,
    checklist: [
      "Registro de ubicación de parches y tipo de defecto",
      "Verificación de dimensiones mínimas de parches",
      "Ensayo END posterior a reparación",
      "Trazabilidad por soldador/fecha/hora en formulario de reparaciones",
    ],
  },
  {
    id: "liberaciones",
    title: "Secuencia de Liberaciones y Documentación",
    category: "Cierre y documentación",
    content: `Secuencia típica:
1. Aviso de fin de instalación de sector.
2. Inspección Pre-Final (QA): visual de uniones, superficie y reparaciones.
3. Marcado de defectos y corrección.
4. Inspección Final con Ingeniero de QA / Supervisor de Geosintéticos.
5. Cierre de observaciones y firma de recepción.
6. Entrega de toda la documentación QC del sector (formularios F2, F3, F4, F6, F7, F8, F9).

El instalador mantiene responsabilidad sobre la geomembrana hasta que el Ingeniero de Obra acepte formalmente la instalación.`,
    checklist: [
      "Acta o registro de Inspección Pre-Final",
      "Listado de defectos y acciones correctivas",
      "Acta de Inspección Final con conformidad QA",
      "Entrega y revisión de formularios F2–F9",
    ],
  },
];

export default function WebInteractivaGeomembrana() {
  const [activeSection, setActiveSection] = useState("intro");

  const currentSection = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="border-b bg-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Despliegue de Geomembrana y Geotextil
          </h1>
          <p className="text-sm text-slate-500">
            Módulo interactivo para Supervisores de Calidad – Procedimiento PO-AT-DOC-02
          </p>
        </div>
        <div className="text-right text-xs text-slate-400">
          <p>Versión demo para capacitación interna</p>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: secciones */}
        <aside className="w-72 border-r bg-white flex flex-col">
          <div className="p-4 border-b">
            <p className="text-xs font-medium text-slate-500 mb-1 uppercase tracking-wide">
              Navegación por secciones
            </p>
            <p className="text-xs text-slate-400">
              Selecciona un tema para revisar los puntos de control como Supervisor de Calidad.
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto p-2 space-y-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm mb-1 transition border
                  ${
                    activeSection === section.id
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }
                `}
              >
                <div className="text-[11px] uppercase tracking-wide text-slate-400">
                  {section.category}
                </div>
                <div className="font-medium">{section.title}</div>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content panel */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <div className="mb-4 text-xs text-slate-500 uppercase tracking-wide">
              Sección seleccionada
            </div>

            <div className="bg-white shadow-sm rounded-2xl border border-slate-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-1">
                {currentSection.title}
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Categoría: {currentSection.category}
              </p>
              <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-line">
                {currentSection.content}
              </div>
            </div>

            {/* Checklist interactivo */}
            {currentSection.checklist && (
              <ChecklistInteractive items={currentSection.checklist} />
            )}

            {/* Panel de notas del supervisor */}
            <NotesPanel />
          </div>
        </main>
      </div>
    </div>
  );
}

function ChecklistInteractive({ items }) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    items.map(() => false)
  );

  const toggleItem = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const completed = checked.filter(Boolean).length;

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-slate-800">
          Checklist para el Supervisor de Calidad
        </h3>
        <span className="text-xs text-slate-500">
          Completado: {completed} / {items.length}
        </span>
      </div>
      <div className="bg-slate-900 text-slate-50 rounded-2xl p-4 mb-2 text-xs">
        Usa este checklist en campo (tablet o notebook) para verificar punto por punto el cumplimiento
        del procedimiento antes de liberar el avance.
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
          >
            <button
              onClick={() => toggleItem(index)}
              className={`mt-0.5 h-4 w-4 flex items-center justify-center rounded border text-[10px] leading-none
                ${checked[index] ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-300"}
              `}
            >
              {checked[index] ? "✔" : ""}
            </button>
            <span className="text-sm text-slate-700">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NotesPanel() {
  const [notes, setNotes] = useState("");

  return (
    <section className="mb-10">
      <h3 className="text-sm font-semibold text-slate-800 mb-2">
        Notas del Supervisor de Calidad
      </h3>
      <p className="text-xs text-slate-500 mb-2">
        Registra aquí criterios adicionales, observaciones del cliente o requisitos particulares del
        proyecto (por ejemplo, KP, Newmont u otros). Puedes copiar y pegar estas notas para
        incorporarlas a informes o NCR.
      </p>
      <textarea
        className="w-full min-h-[120px] rounded-2xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/60"
        placeholder="Ejemplo: exigir fotografía geo-referenciada en cada F2; registrar soldador responsable por cada parche; acordar con inspección el criterio de liberación por sector."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
    </section>
  );
}
