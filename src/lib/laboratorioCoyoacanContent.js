// Medios del Proyecto Laboratorio de Reproducción y Conservación Genética — Coyoacán
const BASE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b';

export const LAB_MEDIA = {
  hero: `${BASE}/262b3119e_WhatsAppImage2026-09-09at231622.jpeg`,
  facility: `${BASE}/687648d29_WhatsAppImage2026-09-09at231639.jpeg`,
  labInterior: `${BASE}/44870ec13_WhatsAppImage2026-09-09at231528.jpeg`,
  workspace: `${BASE}/367b975f3_WhatsAppImage2026-09-09at231543.jpeg`,
  aquarium: `${BASE}/eba5427c0_WhatsAppImage2026-09-09at231522.jpeg`,
  wildType: `${BASE}/3f5a238d8_IMG_0303.JPG`,
  elDorado: `${BASE}/38921f3e2_ElDorado1.JPG`,
  darwin: `${BASE}/fa507fea0_Darwin.JPG`,
};

export const LAB_GALLERY = [
  { url: LAB_MEDIA.facility, caption: { es: 'Instalación del laboratorio en Coyoacán — invernadero comunitario', en: 'Laboratory facility in Coyoacán — community greenhouse' } },
  { url: LAB_MEDIA.labInterior, caption: { es: 'Interior del laboratorio con acuarios y material de investigación', en: 'Laboratory interior with aquariums and research materials' } },
  { url: LAB_MEDIA.workspace, caption: { es: 'Estación de trabajo con tanques y sistemas de iluminación LED', en: 'Workstation with tanks and LED lighting systems' } },
  { url: LAB_MEDIA.aquarium, caption: { es: 'Acuario con ajolote y refugio de terracota', en: 'Aquarium with axolotl and terracotta shelter' } },
  { url: LAB_MEDIA.wildType, caption: { es: 'Ajolote fenotipo silvestre (wild type) — Ambystoma mexicanum', en: 'Wild type axolotl — Ambystoma mexicanum' } },
  { url: LAB_MEDIA.elDorado, caption: { es: 'Ajolote fenotipo leucístico/xántico — branquias rojizas', en: 'Leucistic/xanthic axolotl — reddish gills' } },
  { url: LAB_MEDIA.darwin, caption: { es: 'Ajolote fenotipo hipermelanoide — línea genética de investigación', en: 'Hypermelanoid axolotl — research genetic line' } },
];

export const LAB_GENETIC_LINES = [
  { es: 'Línea silvestre', en: 'Wild type line', icon: '🟤', desc: { es: 'Coloración marrón moteada cercana al fenotipo original', en: 'Mottled brown coloration close to the original phenotype' } },
  { es: 'Línea leucística', en: 'Leucistic line', icon: '🤍', desc: { es: 'Piel clara con branquias rojizas', en: 'Pale skin with reddish gills' } },
  { es: 'Línea hipermelanoide', en: 'Hypermelanoid line', icon: '🖤', desc: { es: 'Coloración oscura, genes recesivos de pigmentación', en: 'Dark coloration, recessive pigmentation genes' } },
  { es: 'Línea xántica', en: 'Xanthic line', icon: '🟡', desc: { es: 'Tonos amarillos y dorados', en: 'Yellow and golden tones' } },
];

export const LAB_COLLABORATORS = [
  { es: 'Laboratorio de Anfibios CORENA – SEDEMA CDMX', en: 'CORENA Amphibian Lab – SEDEMA CDMX' },
  { es: 'CINVESTAV', en: 'CINVESTAV' },
  { es: 'Investigadores ambientales', en: 'Environmental researchers' },
  { es: 'Proyectos de humedales artificiales', en: 'Artificial wetland projects' },
];

export const LAB_SECTIONS = [
  {
    num: 1,
    title: { es: 'Proyecto Integral', en: 'Integral Project' },
    body: {
      es: 'El ajolote mexicano (Ambystoma mexicanum) representa una de las especies más importantes del planeta para la ciencia y la biodiversidad. Sin embargo, actualmente enfrenta una crisis crítica derivada de la pérdida de hábitat, contaminación y endogamia genética.\n\nSantuario Ajolote y CIMA A.C. desarrollan un proyecto integral de conservación genética, restauración ecológica y economía comunitaria para evitar la extinción funcional del ajolote mexicano en los humedales de Xochimilco.',
      en: 'The Mexican axolotl (Ambystoma mexicanum) represents one of the most important species on the planet for science and biodiversity. However, it currently faces a critical crisis derived from habitat loss, pollution, and genetic inbreeding.\n\nSantuario Ajolote and CIMA A.C. develop an integral project of genetic conservation, ecological restoration, and community economy to prevent the functional extinction of the Mexican axolotl in the wetlands of Xochimilco.',
    },
    media: LAB_MEDIA.facility,
    mediaCaption: { es: 'Laboratorio de Reproducción — Santuario Ajolote, Coyoacán, CDMX', en: 'Reproduction Laboratory — Santuario Ajolote, Coyoacán, CDMX' },
  },
  {
    num: 2,
    title: { es: 'Nuestra Historia', en: 'Our History' },
    body: {
      es: 'El proyecto nació en Xochimilco junto a Doña Josefina y Don Roberto, cuando la familia Hernández enfrentaba la posibilidad de vender sus chinampas debido a problemas económicos. A través de un modelo de economía circular y conservación ambiental se evitó la pérdida de estas tierras y se creó una cooperativa comunitaria que actualmente beneficia a más de 150 familias del embarcadero Fernando Celada.\n\nEstas familias se han convertido en guardianes del ajolote mexicano y protectores activos del humedal.',
      en: 'The project was born in Xochimilco alongside Doña Josefina and Don Roberto, when the Hernández family faced the possibility of selling their chinampas due to economic problems. Through a model of circular economy and environmental conservation, the loss of these lands was prevented and a community cooperative was created that currently benefits more than 150 families of the Fernando Celada dock.\n\nThese families have become guardians of the Mexican axolotl and active protectors of the wetland.',
    },
    media: LAB_MEDIA.labInterior,
    mediaCaption: { es: 'Espacio de investigación con acuarios y material de conservación', en: 'Research space with aquariums and conservation materials' },
  },
  {
    num: 3,
    title: { es: 'Banco Genético y Conservación', en: 'Genetic Bank and Conservation' },
    body: {
      es: 'Durante más de cinco años se realizó una búsqueda de líneas genéticas históricas provenientes de ajolotarios tradicionales, chinampas y proyectos locales de Xochimilco y Tláhuac. Actualmente el proyecto conserva 11 familias genéticas derivadas de ejemplares históricos del humedal.\n\nEl objetivo es evitar la endogamia y desarrollar un banco genético rastreable para estudiar el cuello de botella genético que enfrenta la especie.',
      en: 'For more than five years, a search was conducted for historical genetic lines from traditional axolotl sanctuaries, chinampas, and local projects in Xochimilco and Tláhuac. Currently the project conserves 11 genetic families derived from historical specimens from the wetland.\n\nThe objective is to prevent inbreeding and develop a traceable genetic bank to study the genetic bottleneck the species faces.',
    },
    list: {
      es: ['11 familias genéticas conservadas', 'Búsqueda de más de 5 años', 'Ejemplares históricos del humedal', 'Prevención de endogamia', 'Banco genético rastreable', 'Estudio del cuello de botella genético'],
      en: ['11 genetic families conserved', 'Search of more than 5 years', 'Historical specimens from the wetland', 'Inbreeding prevention', 'Traceable genetic bank', 'Genetic bottleneck study'],
    },
  },
  {
    num: 4,
    title: { es: 'Fenotipo Hipermelanoide', en: 'Hypermelanoid Phenotype' },
    body: {
      es: 'El laboratorio desarrolla investigación alrededor del fenotipo hipermelanoide, considerado cercano al color original silvestre del ajolote mexicano. Se busca estudiar genes recesivos relacionados con pigmentación, adaptación y resistencia ambiental, seleccionando líneas específicas para futuros programas reproductivos.',
      en: 'The laboratory conducts research around the hypermelanoid phenotype, considered close to the original wild color of the Mexican axolotl. The goal is to study recessive genes related to pigmentation, adaptation, and environmental resistance, selecting specific lines for future reproductive programs.',
    },
    media: LAB_MEDIA.darwin,
    mediaCaption: { es: 'Ejemplar hipermelanoide — línea genética de investigación', en: 'Hypermelanoid specimen — research genetic line' },
  },
  {
    num: 5,
    title: { es: 'Diversidad Genética del Laboratorio', en: 'Genetic Diversity of the Laboratory' },
    body: {
      es: 'El laboratorio mantiene múltiples líneas genéticas que representan la diversidad fenotípica del ajolote mexicano. Cada línea es rastreada, documentada y cruzada cuidadosamente para preservar la diversidad genética funcional de la especie.',
      en: 'The laboratory maintains multiple genetic lines representing the phenotypic diversity of the Mexican axolotl. Each line is tracked, documented, and carefully crossbred to preserve the functional genetic diversity of the species.',
    },
    isGeneticLines: true,
  },

  {
    num: 7,
    title: { es: 'Colaboraciones Científicas', en: 'Scientific Collaborations' },
    body: {
      es: 'Santuario Ajolote mantiene colaboración con instituciones académicas y científicas para fortalecer la investigación genética del ajolote. Como parte de estas colaboraciones se donaron 11 ejemplares para estudios de genética, endogamia, salud y adaptación a humedales artificiales.',
      en: 'Santuario Ajolote maintains collaboration with academic and scientific institutions to strengthen axolotl genetic research. As part of these collaborations, 11 specimens were donated for studies on genetics, inbreeding, health, and adaptation to artificial wetlands.',
    },
    isCollaborators: true,
  },
  {
    num: 8,
    title: { es: 'Impacto Social', en: 'Social Impact' },
    body: {
      es: 'El proyecto trasciende la conservación biológica. Es un modelo de economía comunitaria donde la ciencia, la tradición y el bienestar social convergen para proteger al ajolote y a las familias que habitan el humedal.',
      en: 'The project goes beyond biological conservation. It is a community economy model where science, tradition, and social welfare converge to protect the axolotl and the families that inhabit the wetland.',
    },
    impact: {
      ambiental: {
        es: ['Conservación de 11 familias genéticas', 'Prevención de endogamia', 'Banco genético rastreable', 'Investigación sobre genes recesivos'],
        en: ['Conservation of 11 genetic families', 'Inbreeding prevention', 'Traceable genetic bank', 'Research on recessive genes'],
      },
      social: {
        es: ['Beneficio a más de 150 familias', 'Cooperativa comunitaria activa', 'Guardianes del ajolote', 'Economía circular comunitaria'],
        en: ['Benefit to more than 150 families', 'Active community cooperative', 'Guardians of the axolotl', 'Community circular economy'],
      },
      economico: {
        es: ['Modelo de economía circular', 'Evita venta de chinampas', 'Derrama económica en embarcadero', 'Reinversión 100% en conservación'],
        en: ['Circular economy model', 'Prevents sale of chinampas', 'Economic spillover at the dock', '100% reinvestment in conservation'],
      },
      cientifico: {
        es: ['Donación de 11 ejemplares para investigación', 'Colaboración con CINVESTAV y CORENA', 'Estudios de adaptación a humedales', 'Documentación genética de la especie'],
        en: ['Donation of 11 specimens for research', 'Collaboration with CINVESTAV and CORENA', 'Adaptation studies to wetlands', 'Genetic documentation of the species'],
      },
    },
  },
  {
    num: 9,
    title: { es: 'Del Laboratorio en Coyoacán a las Cooperativas en Xochimilco', en: 'From the Coyoacán Laboratory to the Xochimilco Cooperatives' },
    body: {
      es: 'El laboratorio de reproducción se encuentra en Coyoacán, Ciudad de México, pero su propósito trasciende sus muros: alimentar la expansión del modelo en nuestras cooperativas comunitarias de Xochimilco.\n\nLas líneas genéticas resguardadas en Coyoacán se destinan a la creación de nuevos ajolotarios dentro de las cooperativas del humedal de Xochimilco, donde cada familia custodia un fragmento del banco genético y se convierte en guardiana activa de la especie. El invernadero de Coyoacán es el corazón científico; las chinampas y cooperativas de Xochimilco son el cuerpo comunitario que da vida al proyecto.',
      en: 'The reproduction laboratory is located in Coyoacán, Mexico City, but its purpose transcends its walls: to feed the expansion of the model in our community cooperatives of Xochimilco.\n\nThe genetic lines safeguarded in Coyoacán are destined for the creation of new axolotl sanctuaries within the cooperatives of the Xochimilco wetland, where each family custodies a fragment of the genetic bank and becomes an active guardian of the species. The Coyoacán greenhouse is the scientific heart; the chinampas and cooperatives of Xochimilco are the community body that brings the project to life.',
    },
    media: LAB_MEDIA.workspace,
    mediaCaption: { es: 'Coyoacán → Xochimilco: del laboratorio a las cooperativas comunitarias', en: 'Coyoacán → Xochimilco: from the laboratory to the community cooperatives' },
  },
  {
    num: 10,
    title: { es: 'Expansión en Xochimilco', en: 'Expansion in Xochimilco' },
    body: {
      es: 'La visión de Santuario Ajolote es consolidar la expansión del modelo Coyoacán → Xochimilco: llevar las líneas genéticas resguardadas en el laboratorio a nuevas cooperativas comunitarias del humedal, creando una red de ajolotarios comunitarios que aseguren la diversidad de la especie antes del punto de no retorno.\n\nCada cooperativa en Xochimilco se convierte en un santuario vivo. La conservación del ajolote es la conservación del humedal, y la conservación del humedal es la conservación de una comunidad entera.',
      en: 'Santuario Ajolote\'s vision is to consolidate the expansion of the Coyoacán → Xochimilco model: bringing the genetic lines safeguarded in the laboratory to new community cooperatives of the wetland, creating a network of community axolotl sanctuaries that ensure the diversity of the species before the point of no return.\n\nEach cooperative in Xochimilco becomes a living sanctuary. The conservation of the axolotl is the conservation of the wetland, and the conservation of the wetland is the conservation of an entire community.',
    },
    pillars: {
      es: ['Coyoacán', 'Xochimilco', 'Cooperativas', 'Ajolotarios', 'Comunidad', 'Humedal', 'Ajolote'],
      en: ['Coyoacán', 'Xochimilco', 'Cooperatives', 'Sanctuaries', 'Community', 'Wetland', 'Axolotl'],
    },
  },
];