// ANEXO I — Embarcaciones que operan sin acreditación
export const EMB_INTRO = {
  es: 'Este anexo no acusa a quienes trabajan en regla: documenta que en el embarcadero del predio zarpan embarcaciones sin que se acredite, con documento en mano, autorización, registro, seguro ni capacitación. Lo que se pide es simple y verificable: que cada unidad y cada patrón se revisen, y que nadie preste el servicio mientras no lo acredite.',
  en: 'This annex does not accuse those operating within the rules: it documents that boats depart from the plot’s landing without proven authorization, registration, insurance or training. What is asked is simple and verifiable: that every vessel and every operator be checked, and that no one run the service until it is proven.',
};

export const EMB_ACREDITAR = [
  {
    icon: 'FileText',
    t: { es: 'Título habilitante', en: 'Operating title' },
    d: {
      es: 'Concesión, permiso o autorización vigente para prestar el servicio de transporte de pasajeros en trajineras, con número, vigencia y autoridad que la emitió.',
      en: 'A current concession, permit or authorization to carry passengers in trajineras, with its number, validity and issuing authority.',
    },
  },
  {
    icon: 'Ship',
    t: { es: 'Registro y matrícula', en: 'Registration and hull number' },
    d: {
      es: 'Matrícula, número económico y padrón de la unidad, vinculados a la persona titular autorizada y no a un tercero.',
      en: 'Hull number, fleet number and registry of the vessel, tied to the authorized holder, not to a third party.',
    },
  },
  {
    icon: 'ShieldCheck',
    t: { es: 'Seguro vigente', en: 'Current insurance' },
    d: {
      es: 'Póliza de responsabilidad civil y daños a terceros con cobertura para pasajeros, vigente a la fecha de la operación.',
      en: 'Liability and third-party policy covering passengers, in force on the date of operation.',
    },
  },
  {
    icon: 'LifeBuoy',
    t: { es: 'Seguridad a bordo', en: 'Safety on board' },
    d: {
      es: 'Chaleco salvavidas por pasajero, capacidad máxima visible, medios de achique y propulsión en condiciones de navegación.',
      en: 'One life vest per passenger, visible maximum capacity, bailers and propulsion fit for navigation.',
    },
  },
  {
    icon: 'Users',
    t: { es: 'Patrón u operador', en: 'Operator' },
    d: {
      es: 'Identificación del patrón, capacitación vigente y vínculo laboral o de servicio con la persona titular del permiso.',
      en: 'Operator identification, current training and an employment or service link with the permit holder.',
    },
  },
  {
    icon: 'Anchor',
    t: { es: 'Autorización del embarcadero', en: 'Landing authorization' },
    d: {
      es: 'Documento que acredite el punto de embarque: ubicación autorizada, compatible con la zonificación del ANP y con la zona federal del cauce.',
      en: 'Document proving the boarding point: an authorized location, compatible with the protected area zoning and the federal zone of the channel.',
    },
  },
];

export const EMB_PEDIMOS = [
  { es: 'Censo físico oficial de las embarcaciones que operan en el embarcadero: número, matrícula, titular, patrón y capacidad.', en: 'An official physical census of the boats operating at the landing: number, hull number, holder, operator and capacity.' },
  { es: 'Verificación documental unidad por unidad, con acta y anexo fotográfico de matrícula y póliza.', en: 'Documentary verification vessel by vessel, with a report and photographic annex of hull number and policy.' },
  { es: 'Suspensión del zarpe de toda unidad que no acredite autorización, seguro y medidas de seguridad.', en: 'Suspension of departures for any vessel that does not prove authorization, insurance and safety measures.' },
  { es: 'Informe de cuántas autorizaciones se han otorgado para operar en ese embarcadero, a quién y con qué fundamento.', en: 'A report of how many authorizations have been granted to operate at that landing, to whom and on what basis.' },
  { es: 'Padrón de patrones y constancia de capacitación, para descartar operación por personas sin vínculo con el titular.', en: 'A registry of operators and proof of training, ruling out operation by people unconnected to the holder.' },
  { es: 'Que la verificación se haga sin dañar a los prestadores que sí cumplen: el objetivo es ordenar el servicio, no cerrarlo.', en: 'That verification be done without harming compliant providers: the goal is to bring order to the service, not to shut it down.' },
];

export const EMB_RIESGOS = [
  { es: 'Seguridad de las personas: sin póliza vigente ni chalecos contados, un accidente no tiene responsable identificable ni recursos para reparar el daño.', en: 'People’s safety: without a current policy or counted life vests, an accident has no identifiable party responsible and no funds to repair the harm.' },
  { es: 'Competencia desleal: quien paga permiso, seguro y mantenimiento compite contra quien no paga nada de eso.', en: 'Unfair competition: those who pay for permits, insurance and maintenance compete against those who pay none of it.' },
  { es: 'Presión sobre el humedal: cada unidad adicional es más visitante, más residuos, más ruido y más oleaje sobre el borde del canal.', en: 'Pressure on the wetland: every extra vessel means more visitors, more waste, more noise and more wake against the canal edge.' },
];

export const EMB_BASE = [
  { es: 'Ley de Movilidad de la Ciudad de México y su reglamento — servicio de transporte de pasajeros', en: 'Mexico City Mobility Act and its regulation — passenger transport service' },
  { es: 'Ley de Aguas Nacionales — uso de cauce y zona federal requiere título', en: 'National Waters Act — use of channel and federal zone requires a title' },
  { es: 'Programa de Manejo del ANP — actividades permitidas por zona', en: 'Protected Area Management Program — activities allowed per zone' },
  { es: 'LGEEPA art. 28 — evaluación de impacto del conjunto, no de la pieza', en: 'LGEEPA art. 28 — impact assessment of the whole, not the piece' },
];

// ANEXO II — Autoridades obligadas a actuar
export const AUT_MATRIZ = [
  {
    autoridad: { es: 'PROFEPA', en: 'PROFEPA' },
    ambito: { es: 'Federal · inspección ambiental', en: 'Federal · environmental inspection' },
    deber: { es: 'Admitir la denuncia, girar turno dentro de los plazos legales, ordenar inspección con acta y dictar medidas de urgente aplicación.', en: 'Admit the complaint, refer it within legal deadlines, order an inspection with a report and impose urgent measures.' },
    omitio: { es: 'No consta en el expediente la inspección ni el acuerdo de admisión notificado.', en: 'Neither the inspection nor a notified admission ruling appears in the file.' },
    pedimos: { es: 'Acuerdo con folio y fecha, inspección diurna y nocturna, clausura y aseguramiento precautorio, plan de restauración.', en: 'A ruling with folio and date, day and night inspection, closure and precautionary seizure, restoration plan.' },
  },
  {
    autoridad: { es: 'SEMARNAT', en: 'SEMARNAT' },
    ambito: { es: 'Federal · impacto ambiental', en: 'Federal · environmental impact' },
    deber: { es: 'Verificar si el conjunto requirió autorización de impacto ambiental y, si no la tiene, proceder contra la obra.', en: 'Verify whether the whole required environmental impact authorization and, if absent, act against the works.' },
    omitio: { es: 'No consta pronunciamiento sobre la inexistencia de autorización para el conjunto.', en: 'No ruling on the absence of authorization for the whole is on record.' },
    pedimos: { es: 'Informe de si existe autorización, su fecha y alcance; en su defecto, inicio de procedimiento.', en: 'A report on whether authorization exists, its date and scope; otherwise, proceedings to begin.' },
  },
  {
    autoridad: { es: 'CONAGUA', en: 'CONAGUA' },
    ambito: { es: 'Federal · cauce y zona federal', en: 'Federal · channel and federal zone' },
    deber: { es: 'Vigilar obras y estructuras en zona federal, deslinde del cauce y descargas al canal.', en: 'Oversee works and structures in the federal zone, the channel boundary and discharges.' },
    omitio: { es: 'No consta verificación de las estructuras de atraque ni del deslinde del borde intervenido.', en: 'No verification of the mooring structures or of the boundary of the intervened edge.' },
    pedimos: { es: 'Inspección de zona federal, deslinde y informe de permisos de obra en el cauce.', en: 'Federal-zone inspection, boundary survey and a report on construction permits in the channel.' },
  },
  {
    autoridad: { es: 'PAOT', en: 'PAOT' },
    ambito: { es: 'Local · procuración ambiental CDMX', en: 'Local · Mexico City environmental enforcement' },
    deber: { es: 'Atender denuncias en suelo de conservación y ANP, con visita de verificación y dictamen.', en: 'Handle complaints on conservation land and in the protected area, with a verification visit and ruling.' },
    omitio: { es: 'No consta visita de verificación sobre el predio ni sobre el embarcadero.', en: 'No verification visit to the plot or the landing is on record.' },
    pedimos: { es: 'Visita de verificación con dictamen y vista a la autoridad competente.', en: 'A verification visit with a ruling, referred to the competent authority.' },
  },
  {
    autoridad: { es: 'SEDEMA', en: 'SEDEMA' },
    ambito: { es: 'Local · autoridad ambiental CDMX', en: 'Local · Mexico City environmental authority' },
    deber: { es: 'Vigilar el cumplimiento en el ANP, sancionar y coordinar la restauración.', en: 'Enforce compliance in the protected area, sanction and coordinate restoration.' },
    omitio: { es: 'No consta acto de inspección ni sanción por el relleno y la nivelación.', en: 'No inspection act or sanction for the fill and leveling is on record.' },
    pedimos: { es: 'Inspección, medidas de seguridad y sanción; restauración supervisada.', en: 'Inspection, security measures and sanction; supervised restoration.' },
  },
  {
    autoridad: { es: 'SEDUVI', en: 'SEDUVI' },
    ambito: { es: 'Local · uso de suelo y licencias', en: 'Local · land use and permits' },
    deber: { es: 'Informar si existe licencia o permiso para estacionamiento, alimentos y eventos en el predio.', en: 'Report whether a license or permit exists for parking, food and events on the plot.' },
    omitio: { es: 'No consta pronunciamiento sobre la licencia de uso de suelo ni sobre el giro comercial.', en: 'No ruling on the land-use license or the commercial activity appears.' },
    pedimos: { es: 'Informe documental de licencias, dictamen y, en su caso, revocación.', en: 'A documentary report of licenses, a ruling and, where applicable, revocation.' },
  },
  {
    autoridad: { es: 'INVEA', en: 'INVEA' },
    ambito: { es: 'Local · verificación administrativa', en: 'Local · administrative verification' },
    deber: { es: 'Verificar giros, anuncios y funcionamiento sin licencia, y dictar medidas.', en: 'Verify businesses, signs and unlicensed operation, and order measures.' },
    omitio: { es: 'No consta verificación de los giros que operan en el acceso.', en: 'No verification of the businesses operating at the gate is on record.' },
    pedimos: { es: 'Visita de verificación y suspensión de giros sin licencia.', en: 'A verification visit and suspension of unlicensed businesses.' },
  },
  {
    autoridad: { es: 'INAH', en: 'INAH' },
    ambito: { es: 'Federal · zona de monumentos', en: 'Federal · monuments zone' },
    deber: { es: 'Autorizar y vigilar obra en zona de monumentos históricos y en el paisaje chinampero.', en: 'Authorize and oversee works in the historic monuments zone and the chinampa landscape.' },
    omitio: { es: 'No consta autorización de obra ni supervisión del área intervenida.', en: 'No work authorization or supervision of the intervened area is on record.' },
    pedimos: { es: 'Informe de autorizaciones y dictamen sobre el impacto al paisaje patrimonial.', en: 'A report on authorizations and a ruling on the impact to the heritage landscape.' },
  },
  {
    autoridad: { es: 'Autoridad de la Zona de Patrimonio Mundial', en: 'World Heritage Zone Authority' },
    ambito: { es: 'Federal · UNESCO 1987', en: 'Federal · UNESCO 1987' },
    deber: { es: 'Evaluar afectaciones al valor universal excepcional del sitio inscrito.', en: 'Assess impacts on the outstanding universal value of the inscribed site.' },
    omitio: { es: 'No consta evaluación del impacto sobre el sitio inscrito.', en: 'No assessment of the impact on the inscribed site appears.' },
    pedimos: { es: 'Dictamen y, de proceder, informe al Comité del Patrimonio Mundial.', en: 'A ruling and, if warranted, a report to the World Heritage Committee.' },
  },
  {
    autoridad: { es: 'Alcaldía Xochimilco', en: 'Xochimilco Borough' },
    ambito: { es: 'Local · licencias y transporte', en: 'Local · permits and transport' },
    deber: { es: 'Vigilar giros mercantiles, vía pública y las autorizaciones de transporte de pasajeros en trajineras.', en: 'Oversee businesses, public space and passenger-transport authorizations for trajineras.' },
    omitio: { es: 'No consta revisión de los giros ni del padrón de embarcaciones del embarcadero.', en: 'No review of the businesses or the landing’s boat registry is on record.' },
    pedimos: { es: 'Padrón de embarcaciones, revisión de licencias y suspensión de lo no autorizado.', en: 'A boat registry, license review and suspension of the unauthorized.' },
  },
  {
    autoridad: { es: 'Protección Civil', en: 'Civil Protection' },
    ambito: { es: 'Local · seguridad de estructuras', en: 'Local · structural safety' },
    deber: { es: 'Dictaminar seguridad de terrazas, accesos y embarcaciones de uso público.', en: 'Rule on the safety of terraces, accesses and vessels used by the public.' },
    omitio: { es: 'No consta dictamen de seguridad de las estructuras de atraque y servicio.', en: 'No safety ruling on the mooring and service structures appears.' },
    pedimos: { es: 'Dictamen de seguridad y medidas precautorias si hay riesgo.', en: 'A safety ruling and precautionary measures where risk exists.' },
  },
  {
    autoridad: { es: 'Autoridad sanitaria', en: 'Health authority' },
    ambito: { es: 'Local · alimentos y bebidas', en: 'Local · food and drink' },
    deber: { es: 'Vigilar condiciones sanitarias de alimentos y bebidas al público.', en: 'Oversee the sanitary conditions of food and drink sold to the public.' },
    omitio: { es: 'No consta verificación sanitaria de los puestos y el servicio de alimentos.', en: 'No sanitary verification of the stalls and food service is on record.' },
    pedimos: { es: 'Verificación sanitaria y acta con resultado.', en: 'A sanitary verification and a report with its outcome.' },
  },
];

export const CONSECUENCIAS = [
  {
    t: { es: 'Responsabilidad administrativa', en: 'Administrative liability' },
    d: {
      es: 'La omisión en el ejercicio de la función es una falta administrativa. La Ley General de Responsabilidades Administrativas y su equivalente capitalina prevén, para las faltas graves, inhabilitación temporal, destitución, sanción económica e indemnización del daño causado.',
      en: 'Omission in the exercise of duty is an administrative offense. The General Act of Administrative Responsibilities and its Mexico City counterpart provide, for serious offenses, temporary disqualification, dismissal, an economic penalty and compensation for the harm caused.',
    },
  },
  {
    t: { es: 'Vista a los órganos de control', en: 'Referral to oversight bodies' },
    d: {
      es: 'Pedimos que la autoridad que conozca la denuncia dé vista a los órganos internos de control federales y locales, y a la Contraloría capitalina, para que se investigue a quien teniendo el deber de actuar no actuó.',
      en: 'We ask that the authority handling the complaint refer it to federal and local internal control bodies and to the city comptroller, so that whoever had a duty to act and did not is investigated.',
    },
  },
  {
    t: { es: 'Plazos que obligan', en: 'Binding deadlines' },
    d: {
      es: 'La denuncia popular obliga a girar turno y a dar seguimiento en plazos breves; el procedimiento administrativo tiene un plazo general de tres meses para resolverse. El silencio también es una decisión y también se puede impugnar.',
      en: 'A popular complaint requires referral and follow-up within short deadlines; administrative procedure has a general three-month deadline to be resolved. Silence is also a decision, and it can also be challenged.',
    },
  },
];

export const RUTA_EXIGIBILIDAD = [
  { es: 'Requerimiento por escrito, con acuse, a cada autoridad sobre el estado de su expediente.', en: 'A written request, with receipt, to each authority on the status of its file.' },
  { es: 'Solicitud de información pública sobre autorizaciones, licencias y actas de inspección.', en: 'Public information requests on authorizations, licenses and inspection reports.' },
  { es: 'Queja y vista al órgano interno de control por omisión en el ejercicio de la función.', en: 'Complaint and referral to the internal control body for omission of duty.' },
  { es: 'Acción por responsabilidad ambiental para exigir la reparación del daño al humedal.', en: 'Environmental liability action to demand repair of the harm to the wetland.' },
];