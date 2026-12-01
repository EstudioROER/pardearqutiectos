/* ==========================================================================
   PARDE Arquitectos — Interactividad Compartida
   Menú móvil, Carrusel 3D Peñablanca (13 vistas), Evaluador 30s, FAQ y Contacto
   ========================================================================== */

(function () {
  'use strict';

  const PARDE_WHATSAPP_SEBASTIAN = '56950196861';
  const PARDE_WHATSAPP_ADOLFO = '56971089393';
  const PARDE_EMAIL = 'contacto@pardearquitectos.com';
  const PARDE_CALENDAR = 'https://calendar.app.google/jpTbRo1u6oxTrh5z9';

  function showToast(message) {
    let toast = document.getElementById('pardeToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'pardeToast';
      toast.className = 'parde-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('visible'), 3200);
  }

  /* 1. Mobile Navigation Drawer */
  function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      const icon = toggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
      document.body.style.overflow = '';
    }

    function openDrawer() {
      drawer.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      const icon = toggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-xmark';
      document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* 2. FAQ Accordions */
  function initFaq() {
    const triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        const parent = item.parentElement;
        if (parent) {
          parent.querySelectorAll('.faq-item.open').forEach((openItem) => {
            openItem.classList.remove('open');
            const openBtn = openItem.querySelector('.faq-trigger');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
          });
        }
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* 3. Repaired 13-Slide Peñablanca 3D Carousel */
  function initPenablancaCarousel() {
    const track = document.getElementById('track');
    const infoPanel = document.getElementById('infoPanel');
    const dotsNav = document.getElementById('indicators');
    const counter = document.getElementById('carouselCounter');
    const btnNext = document.getElementById('btnNext');
    const btnPrev = document.getElementById('btnPrev');

    if (!track || !infoPanel || !dotsNav) return;

    const slidesData = [
      {
        img: 'img/analisis_3d/Vista_1/1.png',
        step: 'Lámina 01 de 13',
        title: 'Terreno Base Georreferenciado',
        desc: 'Levantamiento topográfico digital del paño completo en Peñablanca (20.375 m² útiles).',
        normative: [
          { icon: 'fa-mountain', label: 'Topografía real', value: 'Desnivel central de 15 metros' },
          { icon: 'fa-road', label: 'Accesibilidad', value: 'Frente directo a calle consolidada' }
        ],
        bullet: 'La loma central no es un defecto: se aprovecha como base natural para escalonar edificios y vistas.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.1.png',
        step: 'Lámina 02 de 13',
        title: 'Envolvente Normativa (CIP)',
        desc: 'Aplicación estricta del Plan Regulador Comunal (Zona EX-H2) y rasantes OGUC.',
        normative: [
          { icon: 'fa-ruler-combined', label: 'Rasante aplicada', value: '60° desde deslindes (OGUC)' },
          { icon: 'fa-arrows-left-right', label: 'Distanciamientos', value: 'Retiros y antejardines verificados' }
        ],
        bullet: 'Define con precisión matemática hasta dónde se puede crecer sin infringir asoleamiento de vecinos.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.1.1.png',
        step: 'Lámina 03 de 13',
        title: 'Cabida Volumétrica Máxima',
        desc: 'Cálculo del volumen edificable total (25.129 m² proyectados) y optimización de superficie útil.',
        normative: [
          { icon: 'fa-chart-pie', label: 'Ocupación de suelo', value: 'Máximo 40% permitido por CIP' },
          { icon: 'fa-building', label: 'Potencial estimado', value: 'Hasta 326 unidades residenciales' }
        ],
        bullet: 'Permite defender el valor del terreno con números comprobables frente a inmobiliarias y bancos.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.3.png',
        step: 'Lámina 04 de 13',
        title: 'Planta Topográfica y Ejes de Corte',
        desc: 'Trazado de curvas de nivel cada 50 cm y definición de ejes críticos para el diseño.',
        normative: [
          { icon: 'fa-compass-drafting', label: 'Corte A-A\'', value: 'Sección transversal de la loma' },
          { icon: 'fa-compass-drafting', label: 'Corte B-B\'', value: 'Relación entre vías estructurantes' }
        ],
        bullet: 'Base indispensable para estimar movimientos de tierra y muros de contención antes de comprar.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.4.png',
        step: 'Lámina 05 de 13',
        title: 'Corte Transversal A-A\'',
        desc: 'Estrategia de aterrazamiento para absorber los 15 metros de pendiente.',
        normative: [
          { icon: 'fa-stairs', label: 'Estrategia', value: 'Volúmenes escalonados bajo rasante' },
          { icon: 'fa-layer-group', label: 'Ahorro en obra', value: 'Evita excavaciones profundas costosas' }
        ],
        bullet: 'Escalonar el proyecto reduce costos estructurales y multiplica departamentos con vista despejada.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.5.png',
        step: 'Lámina 06 de 13',
        title: 'Corte Longitudinal B-B\'',
        desc: 'Relación entre Calle Los Coigües y la futura proyección de Av. Las Palmas.',
        normative: [
          { icon: 'fa-sun', label: 'Orientación solar', value: 'Fachadas abiertas a oriente y poniente' },
          { icon: 'fa-tree-city', label: 'Antejardines', value: 'Retiro de 6 m hacia vía estructurante' }
        ],
        bullet: 'La cresta central concentra la mayor constructibilidad libre de sombras.'
      },
      {
        img: 'img/analisis_3d/Vista_1/vias_estructurantes.png',
        step: 'Lámina 07 de 13',
        title: 'Afectación Vial y Conectividad',
        desc: 'Identificación exacta de la franja afecta a utilidad pública y accesos consolidados.',
        normative: [
          { icon: 'fa-road-barrier', label: 'Futura Av. Las Palmas', value: 'Perfil de 20 m (afectación medida)' },
          { icon: 'fa-car', label: 'Calle Los Coigües', value: 'Acceso actual consolidado' }
        ],
        bullet: 'Medir la afectación vial desde el día 1 evita sorpresas al ingresar el anteproyecto a la DOM.'
      },
      {
        img: 'img/analisis_3d/Vista_1/vias_con_volumetria.png',
        step: 'Lámina 08 de 13',
        title: 'Inserción Urbana del Volumen',
        desc: 'Emplazamiento de la masa edificable respetando la vialidad proyectada y el entorno.',
        normative: [
          { icon: 'fa-leaf', label: 'Borde urbano', value: 'Antejardines absorben el impacto vial' },
          { icon: 'fa-shield-halved', label: 'Normativa vial', value: 'Criterios IMIV previstos desde cabida' }
        ],
        bullet: 'El volumen dialoga con la escala residencial del barrio sin perder eficiencia comercial.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.12.png',
        step: 'Lámina 09 de 13',
        title: 'Perspectiva a Escala Peatonal',
        desc: 'Evaluación visual desde el acceso de calle para validar proporción y presencia.',
        normative: [
          { icon: 'fa-person-walking', label: 'Escala humana', value: 'Mitigación de fachada continua' },
          { icon: 'fa-eye', label: 'Transición', value: 'Acceso limpio entre calle y condominio' }
        ],
        bullet: 'El escalonamiento baja la altura percibida desde la vereda y facilita aprobación comunitaria.'
      },
      {
        img: 'img/analisis_3d/Vista_1/1.22.png',
        step: 'Lámina 10 de 13',
        title: 'Terrazas y Patios en Altura',
        desc: 'Acercamiento a la fachada aterrazada aprovechando el perfil del terreno.',
        normative: [
          { icon: 'fa-border-all', label: 'Terrazas vendibles', value: 'Valor comercial superior por unidad' },
          { icon: 'fa-wind', label: 'Ventilación', value: 'Iluminación y ventilación cruzada' }
        ],
        bullet: 'Cada retroceso normativo se convierte en terrazas habitables que elevan el precio de venta por m².'
      },
      {
        img: 'img/analisis_3d/Vista_2/2.png',
        step: 'Lámina 11 de 13',
        title: 'Vista Posterior y Escorrentías',
        desc: 'Análisis de la ladera oriente y manejo natural de aguas lluvias.',
        normative: [
          { icon: 'fa-water', label: 'Aguas lluvia', value: 'Drenaje respetando pendiente natural' },
          { icon: 'fa-map-pin', label: 'Deslindes', value: 'Cota real validada en todo el perímetro' }
        ],
        bullet: 'Anticipar el escurrimiento natural reduce costos de urbanización y mitigación.'
      },
      {
        img: 'img/analisis_3d/Vista_2/2.2.png',
        step: 'Lámina 12 de 13',
        title: 'Control de Sombras y Asoleamiento',
        desc: 'Verificación volumétrica sobre la ladera oriente respecto a predios colindantes.',
        normative: [
          { icon: 'fa-cloud-sun', label: 'Resguardo vecino', value: 'Asoleamiento colindante protegido' },
          { icon: 'fa-check', label: 'Marco legal', value: 'Cumplimiento Art. 2.6.3 OGUC' }
        ],
        bullet: 'Respaldo técnico claro para despejar dudas normativas en comité de compra o revisión DOM.'
      },
      {
        img: 'img/analisis_3d/Vista_2/2.2.2.png',
        step: 'Lámina 13 de 13',
        title: 'Volumetría Final Integrada',
        desc: 'Síntesis del potencial arquitectónico listo para presentar a socios o inversionistas.',
        normative: [
          { icon: 'fa-city', label: 'Resultado', value: 'Cabida clara y lista para anteproyecto' },
          { icon: 'fa-chart-line', label: 'Decisión', value: 'Inversión validada antes de diseñar' }
        ],
        bullet: 'Así pasamos de un terreno difícil de evaluar a un activo claro y comercializable.'
      }
    ];

    track.innerHTML = '';
    dotsNav.innerHTML = '';

    slidesData.forEach((s, index) => {
      const slide = document.createElement('div');
      slide.className = index === 0 ? 'carousel-slide active' : 'carousel-slide';
      const img = document.createElement('img');
      img.src = s.img;
      img.alt = s.title + ' - Estudio de Cabida 3D PARDE Arquitectos';
      img.loading = index === 0 ? 'eager' : 'lazy';
      slide.appendChild(img);
      track.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = index === 0 ? 'carousel-dot active' : 'carousel-dot';
      dot.setAttribute('aria-label', 'Ir a lámina ' + (index + 1));
      dot.addEventListener('click', () => moveToSlide(index));
      dotsNav.appendChild(dot);
    });

    const slides = Array.from(track.children);
    const dots = Array.from(dotsNav.children);
    let currentIndex = 0;

    function renderInfo(index) {
      const s = slidesData[index];
      if (counter) counter.textContent = (index + 1) + ' / ' + slidesData.length;

      const cardsHtml = s.normative
        .map(
          (n) => `
          <div class="normative-card">
            <i class="fa-solid ${n.icon}"></i>
            <div>
              <h4>${n.label}</h4>
              <p>${n.value}</p>
            </div>
          </div>`
        )
        .join('');

      infoPanel.innerHTML = `
        <div>
          <span class="info-step-pill">${s.step}</span>
          <h3>${s.title}</h3>
          <p class="info-desc">${s.desc}</p>
          <div class="normative-cards">${cardsHtml}</div>
          <div class="info-insight"><strong>Clave comercial:</strong> ${s.bullet}</div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; padding-top:12px; border-top:1px solid var(--border);">
          <a href="ejemplo_demo/3_Dossier_Web_Interactivo/dossier-penablanca.html" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-folder-open"></i> Ver Dossier Interactivo
          </a>
          <a href="ejemplo_demo/3_Dossier_Web_Interactivo/terreno-penablanca/visor_3d.html" class="btn btn-outline btn-sm">
            <i class="fa-solid fa-cube"></i> Abrir Visor 3D
          </a>
        </div>
      `;
    }

    function moveToSlide(index) {
      slides[currentIndex].classList.remove('active');
      dots[currentIndex].classList.remove('active');
      currentIndex = (index + slidesData.length) % slidesData.length;
      slides[currentIndex].classList.add('active');
      dots[currentIndex].classList.add('active');
      renderInfo(currentIndex);
    }

    if (btnNext) btnNext.addEventListener('click', () => moveToSlide(currentIndex + 1));
    if (btnPrev) btnPrev.addEventListener('click', () => moveToSlide(currentIndex - 1));

    renderInfo(0);
  }

  /* 4. Interactive 30-Second Project Evaluator */
  function initEvaluator() {
    const container = document.getElementById('pardeEvaluator');
    if (!container) return;

    const state = {
      step: 1,
      servicio: '',
      perfil: '',
      comuna: '',
      superficie: '',
      urgencia: ''
    };

    function getRecommendation() {
      if (state.servicio === 'Diseño de Casa / Vivienda') {
        return {
          tag: 'Recomendación: Diseño Arquitectónico',
          title: 'Anteproyecto y Diseño de Vivienda a Medida',
          desc: 'Partimos revisando la normativa de tu terreno (CIP y Plan Regulador) para definir metros posibles, programa de recintos y presupuesto realista antes de diseñar tu casa y gestionar el permiso DOM.',
          price: 'Evaluación inicial gratis · Honorarios según m²',
          planValue: 'Diseño Arquitectónico (Casa / Vivienda)'
        };
      }
      if (state.servicio === 'Diseño Comercial / Inmobiliario') {
        return {
          tag: 'Recomendación: Cabida + Diseño Arquitectónico',
          title: 'Estudio de Cabida + Anteproyecto Arquitectónico',
          desc: 'Validamos primero la rentabilidad y metros vendibles o arrendables en 3D y luego desarrollamos el proyecto arquitectónico completo y expediente para Dirección de Obras Municipales.',
          price: 'Cabida desde 20 UF + IVA · Proyecto a medida',
          planValue: 'Diseño Arquitectónico Comercial / Inmobiliario'
        };
      }
      if (state.perfil === 'Corredor o Inmobiliaria' || state.superficie === 'Más de 2.500 m²') {
        return {
          tag: 'Recomendación: Plan Dossier Comercial 3D',
          title: 'Estudio de Cabida + Dossier Web 3D para Venta',
          desc: 'Para paños medianos o grandes y venta a inversionistas, combinar la auditoría normativa con una página interactiva y visor 3D elimina dudas de compradores y defiende el precio del terreno.',
          price: 'Desde 45 UF + IVA (o Cabida 3D desde 20 UF + IVA)',
          planValue: 'Plan Dossier Comercial 3D (45 UF + IVA)'
        };
      }
      return {
        tag: 'Recomendación: Diagnóstico Express de Terreno',
        title: 'Diagnóstico Express Normativo y de Cabida',
        desc: 'La forma más rápida y económica de saber con certeza qué y cuánto se puede construir en tu terreno antes de comprar, vender o invertir en un proyecto completo.',
        price: 'Desde 9 UF + IVA · Entrega en 3 a 5 días hábiles',
        planValue: 'Diagnóstico Express de Terreno (desde 9 UF + IVA)'
      };
    }

    function render() {
      const bars = [1, 2, 3, 4]
        .map((n) => `<div class="eval-step-bar ${state.step >= n ? 'active' : ''}"></div>`)
        .join('');

      if (state.step === 1) {
        container.innerHTML = `
          <div class="eval-progress">${bars}</div>
          <div class="eval-step-label">Paso 1 de 4</div>
          <h3 class="eval-question">¿Qué necesitas resolver hoy?</h3>
          <div class="eval-options">
            <button type="button" class="eval-option-btn ${state.servicio === 'Estudio de Cabida (Terreno)' ? 'selected' : ''}" data-val="Estudio de Cabida (Terreno)">
              <strong><i class="fa-solid fa-cubes"></i> Estudio de Cabida</strong>
              <span>Saber qué y cuánto se puede construir en un terreno.</span>
            </button>
            <button type="button" class="eval-option-btn ${state.servicio === 'Vender o Comprar Terreno' ? 'selected' : ''}" data-val="Vender o Comprar Terreno">
              <strong><i class="fa-solid fa-handshake"></i> Evaluar compra / venta</strong>
              <span>Validar normativa (CIP) y defender el precio del paño.</span>
            </button>
            <button type="button" class="eval-option-btn ${state.servicio === 'Diseño de Casa / Vivienda' ? 'selected' : ''}" data-val="Diseño de Casa / Vivienda">
              <strong><i class="fa-solid fa-house"></i> Diseño de Casa</strong>
              <span>Casa a medida, segunda vivienda o remodelación mayor.</span>
            </button>
            <button type="button" class="eval-option-btn ${state.servicio === 'Diseño Comercial / Inmobiliario' ? 'selected' : ''}" data-val="Diseño Comercial / Inmobiliario">
              <strong><i class="fa-solid fa-building"></i> Proyecto Inmobiliario / Local</strong>
              <span>Condominio, edificio, strip center o equipamiento.</span>
            </button>
          </div>
        `;
        container.querySelectorAll('.eval-option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.servicio = btn.dataset.val;
            state.step = 2;
            render();
          });
        });
      } else if (state.step === 2) {
        container.innerHTML = `
          <div class="eval-progress">${bars}</div>
          <div class="eval-step-label">Paso 2 de 4</div>
          <h3 class="eval-question">¿Cuál es tu rol y tamaño aproximado?</h3>
          <div class="eval-options">
            <button type="button" class="eval-option-btn ${state.perfil === 'Propietario Particular' ? 'selected' : ''}" data-perfil="Propietario Particular" data-sup="Hasta 1.000 m²">
              <strong><i class="fa-solid fa-user"></i> Propietario (sitio o parcela)</strong>
              <span>Terreno habitacional o parcela hasta ~1.000 m².</span>
            </button>
            <button type="button" class="eval-option-btn ${state.perfil === 'Corredor o Inmobiliaria' ? 'selected' : ''}" data-perfil="Corredor o Inmobiliaria" data-sup="Más de 2.500 m²">
              <strong><i class="fa-solid fa-briefcase"></i> Corredor / Inmobiliaria</strong>
              <span>Paño comercial o macrolote para venta o desarrollo.</span>
            </button>
            <button type="button" class="eval-option-btn ${state.perfil === 'Inversionista' ? 'selected' : ''}" data-perfil="Inversionista" data-sup="1.000 a 2.500 m²">
              <strong><i class="fa-solid fa-chart-line"></i> Inversionista / Comprador</strong>
              <span>Estoy evaluando si conviene comprar un terreno.</span>
            </button>
            <button type="button" class="eval-option-btn ${state.perfil === 'Empresa / Comercio' ? 'selected' : ''}" data-perfil="Empresa / Comercio" data-sup="Proyecto a definir">
              <strong><i class="fa-solid fa-store"></i> Empresa / Negocio</strong>
              <span>Necesito diseñar local, oficina o ampliación.</span>
            </button>
          </div>
          <div class="eval-nav">
            <button type="button" class="btn btn-outline btn-sm" id="evalBack"><i class="fa-solid fa-arrow-left"></i> Volver</button>
          </div>
        `;
        container.querySelectorAll('.eval-option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.perfil = btn.dataset.perfil;
            state.superficie = btn.dataset.sup;
            state.step = 3;
            render();
          });
        });
        container.querySelector('#evalBack').addEventListener('click', () => {
          state.step = 1;
          render();
        });
      } else if (state.step === 3) {
        container.innerHTML = `
          <div class="eval-progress">${bars}</div>
          <div class="eval-step-label">Paso 3 de 4</div>
          <h3 class="eval-question">¿En qué comuna está el terreno o proyecto?</h3>
          <div class="eval-input-group">
            <div>
              <label for="evalComuna">Comuna y región (ej. Providencia, Villa Alemana, Concón, Las Condes)</label>
              <input type="text" id="evalComuna" class="form-control mt-1" placeholder="Escribe la comuna..." value="${state.comuna}">
            </div>
            <div>
              <label for="evalUrgencia">¿En qué plazo te gustaría avanzar?</label>
              <select id="evalUrgencia" class="form-control mt-1">
                <option value="Lo antes posible (esta semana)">Lo antes posible (esta semana)</option>
                <option value="Este mes">Este mes</option>
                <option value="En 1 a 3 meses">En 1 a 3 meses</option>
                <option value="Solo estoy cotizando para evaluar">Solo estoy cotizando para evaluar</option>
              </select>
            </div>
          </div>
          <div class="eval-nav">
            <button type="button" class="btn btn-outline btn-sm" id="evalBack"><i class="fa-solid fa-arrow-left"></i> Volver</button>
            <button type="button" class="btn btn-primary" id="evalNext">Ver orientación <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        `;
        const urgenciaSel = container.querySelector('#evalUrgencia');
        if (state.urgencia) urgenciaSel.value = state.urgencia;
        container.querySelector('#evalBack').addEventListener('click', () => {
          state.step = 2;
          render();
        });
        container.querySelector('#evalNext').addEventListener('click', () => {
          const val = container.querySelector('#evalComuna').value.trim();
          state.comuna = val || 'Por confirmar';
          state.urgencia = urgenciaSel.value;
          state.step = 4;
          render();
        });
      } else {
        const rec = getRecommendation();
        const waText = encodeURIComponent(
          `Hola PARDE Arquitectos, completé el evaluador en su web:\n` +
            `• Servicio: ${state.servicio}\n` +
            `• Perfil: ${state.perfil} (${state.superficie})\n` +
            `• Comuna: ${state.comuna}\n` +
            `• Plazo: ${state.urgencia}\n` +
            `• Opción sugerida: ${rec.planValue}\n\n` +
            `¿Podemos revisar factibilidad y cotizar?`
        );
        const waUrl = `https://wa.me/${PARDE_WHATSAPP_SEBASTIAN}?text=${waText}`;

        container.innerHTML = `
          <div class="eval-progress">${bars}</div>
          <div class="eval-result-box">
            <span class="eval-result-tag">${rec.tag}</span>
            <h3>${rec.title}</h3>
            <p>${rec.desc}</p>
            <div class="eval-summary-pills">
              <span><i class="fa-solid fa-tag"></i> ${rec.price}</span>
              <span><i class="fa-solid fa-location-dot"></i> ${state.comuna}</span>
              <span><i class="fa-regular fa-clock"></i> ${state.urgencia}</span>
            </div>
            <div class="eval-result-actions">
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                <i class="fa-brands fa-whatsapp"></i> Enviar resumen por WhatsApp
              </a>
              <a href="${PARDE_CALENDAR}" target="_blank" rel="noopener" class="btn btn-dark">
                <i class="fa-regular fa-calendar-check"></i> Agendar 15 min gratis
              </a>
            </div>
          </div>
          <div class="eval-nav">
            <button type="button" class="btn btn-outline btn-sm" id="evalRestart"><i class="fa-solid fa-rotate-left"></i> Volver a evaluar</button>
            <a href="#contacto" class="btn btn-outline btn-sm" id="evalFillContact">Pasar al formulario</a>
          </div>
        `;

        container.querySelector('#evalRestart').addEventListener('click', () => {
          state.step = 1;
          render();
        });

        const fillBtn = container.querySelector('#evalFillContact');
        if (fillBtn) {
          fillBtn.addEventListener('click', () => {
            const servicioSelect = document.getElementById('contactoServicio');
            const comunaInput = document.getElementById('contactoComuna');
            const mensajeInput = document.getElementById('contactoMensaje');
            if (servicioSelect) {
              for (const opt of servicioSelect.options) {
                if (opt.text.toLowerCase().includes(state.servicio.split(' ')[0].toLowerCase())) {
                  servicioSelect.value = opt.value;
                  break;
                }
              }
            }
            if (comunaInput && state.comuna !== 'Por confirmar') comunaInput.value = state.comuna;
            if (mensajeInput) {
              mensajeInput.value = `Hola, soy ${state.perfil}. Necesito orientación sobre ${state.servicio} (${state.superficie}) en ${state.comuna}. Plazo estimado: ${state.urgencia}.`;
            }
          });
        }
      }
    }

    render();
  }

  /* 5. Smart Contact Form (Zero exposed secrets — Direct WhatsApp + Email + Copy) */
  function initContactForm() {
    const form = document.getElementById('pardeContactForm');
    if (!form) return;

    // Prefill from URL query param (?plan=...)
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan') || params.get('asunto');
    const servicioSelect = document.getElementById('contactoServicio');
    if (planParam && servicioSelect) {
      let matched = false;
      for (const opt of servicioSelect.options) {
        if (opt.value.toLowerCase() === planParam.toLowerCase() || opt.text.toLowerCase().includes(planParam.toLowerCase())) {
          servicioSelect.value = opt.value;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const extraOpt = document.createElement('option');
        extraOpt.value = planParam;
        extraOpt.textContent = planParam;
        servicioSelect.appendChild(extraOpt);
        servicioSelect.value = planParam;
      }
    }

    // Bind plan buttons on same page
    document.querySelectorAll('[data-select-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPlan = btn.getAttribute('data-select-plan');
        if (servicioSelect && targetPlan) {
          for (const opt of servicioSelect.options) {
            if (opt.value === targetPlan || opt.text.includes(targetPlan)) {
              servicioSelect.value = opt.value;
              break;
            }
          }
        }
      });
    });

    function buildMessage() {
      const nombre = (document.getElementById('contactoNombre')?.value || '').trim();
      const email = (document.getElementById('contactoEmail')?.value || '').trim();
      const servicio = (document.getElementById('contactoServicio')?.value || 'Consulta general').trim();
      const comuna = (document.getElementById('contactoComuna')?.value || 'No especificada').trim();
      const mensaje = (document.getElementById('contactoMensaje')?.value || '').trim();

      if (!nombre) {
        showToast('Por favor escribe tu nombre para preparar la consulta.');
        document.getElementById('contactoNombre')?.focus();
        return null;
      }

      const subject = `Consulta PARDE Arquitectos — ${servicio} (${comuna})`;
      const body =
        `Hola PARDE Arquitectos,\n\n` +
        `Mi nombre es ${nombre}${email ? ` (${email})` : ''}.\n` +
        `Servicio de interés: ${servicio}\n` +
        `Comuna / Ubicación: ${comuna}\n` +
        (mensaje ? `\nDetalles del terreno o proyecto:\n${mensaje}\n` : '') +
        `\nQuedo atento/a para coordinar.`;

      return { subject, body };
    }

    const btnWa = document.getElementById('btnSendWhatsApp');
    const btnMail = document.getElementById('btnSendEmail');
    const btnCopy = document.getElementById('btnCopyMessage');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = buildMessage();
      if (!data) return;
      const url = `https://wa.me/${PARDE_WHATSAPP_SEBASTIAN}?text=${encodeURIComponent(data.body)}`;
      window.open(url, '_blank', 'noopener');
      showToast('Abriendo WhatsApp con tu consulta lista.');
    });

    if (btnWa) {
      btnWa.addEventListener('click', () => {
        const data = buildMessage();
        if (!data) return;
        const url = `https://wa.me/${PARDE_WHATSAPP_SEBASTIAN}?text=${encodeURIComponent(data.body)}`;
        window.open(url, '_blank', 'noopener');
        showToast('Abriendo WhatsApp con tu consulta lista.');
      });
    }

    if (btnMail) {
      btnMail.addEventListener('click', () => {
        const data = buildMessage();
        if (!data) return;
        const mailto = `mailto:${PARDE_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
        window.location.href = mailto;
        showToast('Abriendo tu correo hacia contacto@pardearquitectos.com.');
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener('click', () => {
        const data = buildMessage();
        if (!data) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(data.body).then(() => {
            showToast('Mensaje copiado. Pégalo en tu correo o WhatsApp.');
          });
        } else {
          showToast('Puedes enviarlo directo por WhatsApp o correo.');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initFaq();
    initPenablancaCarousel();
    initEvaluator();
    initContactForm();
  });
})();
