
import React from "react";
import "./styles.css";

import walterPhoto from "./assets/walter-profesional.png";

import cmCarga from "./assets/cm-turismo-carga-masiva.png";
import cmSelector from "./assets/cm-turismo-selector-fecha.png";
import cmOpciones from "./assets/cm-turismo-opciones-paquete.png";
import cmVariacion from "./assets/cm-turismo-variacion.png";
import cmBalance from "./assets/cm-turismo-balance.png";

import aquaModulos1 from "./assets/aqua-modulos-1.png";
import aquaModulos2 from "./assets/aqua-modulos-2.png";
import aquaReportes from "./assets/aqua-reportes.png";
import aquaStock from "./assets/aqua-stock.png";
import aquaInbox from "./assets/aqua-inbox.png";
import aquaAutomatizaciones from "./assets/aqua-automatizaciones.png";
import aquaPOS from "./assets/aqua-pos-front.png";

const WHATSAPP_URL = "https://wa.me/5493541225990";
const LINKEDIN_URL = "https://www.linkedin.com/in/walter-chao88/";

function ValueCard({ title, text }) {
  return (
    <div className="card value-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

function ImageGrid({ images }) {
  return (
    <div className="image-grid">
      {images.map((item) => (
        <figure key={item.label} className="image-figure">
          <img src={item.src} alt={item.label} />
          <figcaption>{item.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#perfil">Ir al contenido</a>
      <header className="site-header">
        <a className="wordmark" href="#perfil" aria-label="Walter Chao, inicio">
          <span className="monogram" aria-hidden="true">WC</span>
          <span>Walter Chao<small>Marketing &amp; Negocios</small></span>
        </a>
        <nav className="site-nav" aria-label="Secciones del portafolio">
          <a href="#experiencia">Experiencia</a>
          <a href="#especialidades">Especialidades</a>
          <a href="#metodologia">Metodología</a>
          <a href="#casos">Proyectos</a>
          <a href="#formacion">Formación</a>
          <a className="nav-contact" href="#contacto">Contacto</a>
        </nav>
      </header>
      <main>
      <section id="perfil" className="section hero">
        <div className="hero-copy">
          <p className="eyebrow">Liderazgo de marketing · Marca · Producto digital</p>
          <h1>Walter Chao</h1>
          <h2>
            Estrategia de marketing con una mirada comercial y gestión basada en indicadores.
          </h2>
          <p className="lead">
            Soy especialista en marketing con una mirada comercial. Trabajo con objetivos claros y defino indicadores para cada etapa del embudo. Así detecto desvíos y diseño planes de acción alineados con la estrategia de la marca.
          </p>

          <div className="button-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="button primary">
              Contactar por WhatsApp
            </a>
            <a href="#experiencia" className="button secondary">
              Ver experiencia
            </a>
            <a href="#casos" className="button secondary">
              Ver casos reales
            </a>
          </div>
        </div>

        <div className="photo-card">
          <img src={walterPhoto} alt="Walter Chao" />
        </div>
      </section>

      <section id="experiencia" className="section experience-section">
        <p className="eyebrow"><span className="section-num">01</span> Trayectoria profesional</p>
        <h2 className="section-title">Liderazgo de equipos, marca y negocios digitales</h2>
        <p className="lead section-lead">Mi experiencia en retail y emprendimientos combina estrategia, comunicación, análisis de mercado y experiencia del cliente.</p>

        <article className="card case-card">
          <p className="eyebrow">Aqua Natura · 2025 – actualidad</p>
          <h3>Cofundador y administrador</h3>
          <p className="lead case-lead">Gestiono el negocio, defino promociones y acciones de fidelización, coordino la atención y el reparto, y mejoro los procesos operativos.</p>
          <div className="tags"><Tag>Fidelización</Tag><Tag>Promociones</Tag><Tag>Experiencia del cliente</Tag><Tag>Indicadores de venta</Tag></div>
        </article>

        <article className="card case-card">
          <p className="eyebrow">C&amp;M Turismo · nov. 2023 – dic. 2025</p>
          <h3>Fundador</h3>
          <p className="lead case-lead">Diseñé propuestas turísticas y campañas de comunicación. Gestioné el marketing y la experiencia del cliente, desde la consulta hasta la contratación.</p>
          <div className="tags"><Tag>Propuesta de valor</Tag><Tag>Comunicación</Tag><Tag>Experiencia del cliente</Tag></div>
        </article>

        <article className="card case-card">
          <p className="eyebrow">Libertad S.A. · sep. 2021 – oct. 2025</p>
          <h3>Líder de Marketing y Negocios Digitales</h3>
          <div className="experience-details">
            <p><strong>Marca y posicionamiento.</strong> Coordiné planes y campañas de comunicación en tiendas, redes sociales y canales digitales. Evalué alcance, frecuencia e interacciones frente a los objetivos de marca.</p>
            <p><strong>Marketing digital y performance.</strong> Administré presupuestos separados de branding y performance, con inversión en Google Ads y Meta Ads. Contrasté ROI y conversión global con las metas y, ante desvíos, profundicé con el equipo en los indicadores de cada etapa, desde impresiones y CTR hasta el pago aprobado.</p>
            <p><strong>Mercado, producto y consumidor.</strong> Analicé tendencias, participación por categoría y subcategoría, pricing, ocasiones de consumo, motivadores y decisores de compra, frecuencia, ticket promedio, unidades por ticket y recompra para orientar propuestas de valor, promociones y mensajes.</p>
            <p><strong>Gestión y rentabilidad.</strong> Evalué márgenes y elasticidad ante promociones, negocié con proveedores de productos y medios de pago, y articulé acciones con los equipos responsables.</p>
          </div>
          <div className="tags"><Tag>Branding</Tag><Tag>Performance</Tag><Tag>Marketing omnicanal</Tag><Tag>Investigación de mercado</Tag><Tag>Producto</Tag><Tag>KPIs</Tag></div>
        </article>

        <article className="card case-card">
          <p className="eyebrow">Casa del Audio · ago. 2017 – sep. 2021</p>
          <h3>Gerente de Marketing Digital, Contact Center y Ventas Online</h3>
          <div className="experience-details">
            <p><strong>Estrategia digital.</strong> Lideré Marketing Digital, gestioné presupuestos para Google Ads y Meta Ads y coordiné la comunicación orgánica en redes sociales, agencias e influencers.</p>
            <p><strong>Gestión del embudo completo.</strong> Partí de la conversión global frente a la meta; analicé rendimiento de la comunicación, captación, seguimiento en CRM, atención y pago aprobado para identificar causas de desvíos y oportunidades de mejora.</p>
            <p><strong>Liderazgo de equipos.</strong> Coordiné Marketing Digital, Contact Center y Ventas Online con objetivos e indicadores por etapa. Articulé campañas, lanzamientos y acciones de posicionamiento con proveedores.</p>
          </div>
          <div className="tags"><Tag>Dirección de marketing digital</Tag><Tag>CRM</Tag><Tag>Generación de demanda</Tag><Tag>Customer Experience</Tag><Tag>E-commerce</Tag></div>
        </article>

        <article className="card case-card">
          <p className="eyebrow">Casa del Audio · ago. 2013 – ago. 2017</p>
          <h3>Ventas, almacén, procesos y logística</h3>
          <p className="lead case-lead">Evolucioné hacia funciones de operación, logística y mejora de procesos, construyendo una mirada integral del negocio.</p>
        </article>
      </section>

      <section id="especialidades" className="section specialties-section">
        <p className="eyebrow"><span className="section-num">02</span> Especialidades</p>
        <h2 className="section-title">Marketing integral, desde la estrategia hasta la evaluación de resultados</h2>
        <div className="value-grid">
          <ValueCard title="Marca y posicionamiento" text="Estrategia de marca, propuesta de valor, plan de comunicación, contenidos y coherencia entre puntos de contacto. Alcance, frecuencia e interacciones como indicadores de marca." />
          <ValueCard title="Marketing digital y performance" text="Definición de objetivos, segmentación, asignación de presupuesto y gestión estratégica de Google Ads y Meta Ads, coordinando a los especialistas y agencias responsables de la ejecución." />
          <ValueCard title="Mercado y producto" text="Tendencias, participación, pricing, benchmark competitivo, análisis de categorías y diseño de propuestas de valor." />
          <ValueCard title="Consumidor y experiencia" text="Ocasiones de consumo, motivadores y decisores, frecuencia de compra, ticket promedio, unidades por ticket y recompra. CRM y fidelización." />
          <ValueCard title="Indicadores y optimización" text="ROI, conversión, alcance e interacciones según el objetivo. Diagnóstico del embudo completo y planes de acción específicos por etapa." />
          <ValueCard title="Liderazgo y coordinación" text="Gestión de equipos, objetivos, presupuestos, prioridades, agencias y proveedores. Seguimiento continuo para ajustar acciones ante desvíos." />
        </div>
      </section>

      <section id="metodologia" className="section method-section">
        <p className="eyebrow"><span className="section-num">03</span> Metodología de gestión</p>
        <h2 className="section-title">Del objetivo a la acción, con información objetiva</h2>
        <div className="value-grid process-grid">
          <ValueCard title="1. Definir el objetivo" text="Alinear la estrategia de marketing con las prioridades de la marca y del negocio. Establecer indicadores y metas medibles." />
          <ValueCard title="2. Monitorear indicadores" text="Revisar primero los indicadores globales: ROI, conversión, alcance e interacciones, según el objetivo de la acción." />
          <ValueCard title="3. Diagnosticar desvíos" text="Profundizar en las métricas de cada etapa del embudo, desde la comunicación hasta la conversión y fidelización, para identificar causas." />
          <ValueCard title="4. Ajustar y evaluar" text="Diseñar planes de acción con responsables y prioridades; volver a medir para validar el impacto y seguir mejorando." />
        </div>
      </section>

      <section id="casos" className="section projects-section">
        <p className="eyebrow"><span className="section-num">04</span> Tecnología aplicada al negocio</p>
        <h2 className="section-title">Diseño y desarrollo de soluciones tecnológicas</h2>
        <div className="project-intro">
          <p className="lead">Además de liderar estrategias de marketing y negocios digitales, he diseñado y desarrollado soluciones tecnológicas aplicadas al negocio, partiendo de necesidades concretas de los clientes y de la operación.</p>
          <p>Mi enfoque es conectar estrategia, procesos y tecnología: mejorar la experiencia del cliente, automatizar tareas, facilitar la gestión y disponer de información objetiva para la toma de decisiones.</p>
          <div className="tags"><Tag>Experiencia del cliente</Tag><Tag>Automatización de procesos</Tag><Tag>Fidelización</Tag><Tag>Información para decidir</Tag></div>
        </div>
        <h3 className="examples-heading">Proyectos reales desarrollados</h3>

        <article className="card case-card">
          <h3>C&M Turismo</h3>
          <p className="lead case-lead">
            Diseño de propuestas turísticas y mejora del recorrido del cliente: desde la presentación de alternativas de viaje y fechas hasta la contratación, cobranzas y seguimiento. Los sistemas respaldan la estrategia comercial y la experiencia.
          </p>
          <div className="tags">
            <Tag>Carga masiva</Tag>
            <Tag>WooCommerce aplicado</Tag>
            <Tag>Procesos comerciales</Tag>
            <Tag>Cobranzas y pagos</Tag>
            <Tag>UX operativa</Tag>
          </div>
          <ImageGrid images={[
            {src: cmCarga, label: "Panel de carga masiva de variaciones"},
            {src: cmSelector, label: "Selector de fecha de salida en frontend"},
            {src: cmOpciones, label: "Opciones de paquete para una fecha"},
            {src: cmVariacion, label: "Información de variación seleccionada"},
            {src: cmBalance, label: "Balance de cobros y pagos"},
          ]} />
        </article>

        <article className="card case-card">
          <h3>Aqua Natura</h3>
          <p className="lead case-lead">
            Gestión de la experiencia del cliente y fidelización en una distribuidora de agua: promociones, puntos, atención y seguimiento del reparto. Los reportes de ventas y la gestión de stock permiten organizar la operación y apoyar decisiones.
          </p>
          <div className="tags">
            <Tag>Operación comercial</Tag>
            <Tag>Reparto</Tag>
            <Tag>WhatsApp</Tag>
            <Tag>Fidelización</Tag>
            <Tag>Stock y trazabilidad</Tag>
            <Tag>Reportes</Tag>
          </div>
          <ImageGrid images={[
            {src: aquaPOS, label: "Front del POS con clientes, beneficios y pagos"},
            {src: aquaModulos1, label: "Panel modular de operación"},
            {src: aquaModulos2, label: "Módulos de gestión interna"},
            {src: aquaReportes, label: "Resumen de ventas e informes"},
            {src: aquaStock, label: "Stock de bidones en clientes, camioneta y planta"},
            {src: aquaInbox, label: "Inbox WhatsApp"},
            {src: aquaAutomatizaciones, label: "Automatizaciones de mensajes por WhatsApp"},
          ]} />
        </article>
      </section>

      <section id="herramientas" className="section tools-section">
        <p className="eyebrow"><span className="section-num">05</span> Herramientas</p>
        <h2 className="section-title">
          Herramientas para gestionar, medir y mejorar.
        </h2>
        <p className="lead section-lead">
          Google Ads y Meta Ads (gestión estratégica) · Google Analytics · Excel avanzado · CRM · Email marketing · WordPress · WooCommerce · Automatización y reportes
        </p>
      </section>

      <section id="formacion" className="section education-section">
        <p className="eyebrow"><span className="section-num">06</span> Formación</p>
        <h2 className="section-title">Aprendizaje continuo</h2>
        <div className="value-grid">
          <ValueCard title="SEO Specialist" text="Curso · Punto Rojo" />
          <ValueCard title="Licenciatura en Administración" text="Universidad Nacional del Oeste (estudios incompletos)" />
          <ValueCard title="Gestión Logística" text="Capacitarte" />
          <ValueCard title="Despachante Operativo de Aeronaves" text="INAC" />
        </div>
      </section>

      <section id="contacto" className="section contact-section">
        <p className="eyebrow"><span className="section-num">07</span> Contacto</p>
        <h2 className="section-title">
          Conversemos sobre marketing, marca y crecimiento.
        </h2>
        <p className="lead section-lead">
          Estoy abierto a oportunidades de liderazgo de marketing y proyectos en los que pueda aportar estrategia, gestión por indicadores y experiencia de negocio.
        </p>

        <div className="button-row centered">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="button primary">
            Escribirme por WhatsApp
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="button secondary">
            Ver LinkedIn
          </a>
        </div>
      </section>

      </main>
      <footer>
        © {new Date().getFullYear()} Walter Chao · Liderazgo de marketing, marca y producto digital.
      </footer>
    </div>
  );
}
