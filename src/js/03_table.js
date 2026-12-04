  /**
   * ==========================================================================
   * ELEMENTAL CORE v2.0 — IUPAC Periodic Table, Preview Card,
   * Thermal Simulator & Unified Filters
   * ==========================================================================
   */
  if (typeof I18n !== 'undefined' && I18n.registerTranslations) {
    I18n.registerTranslations(
      {
        'table.lanthanides': 'Lanthanides',
        'table.actinides': 'Actinides',
        'table.radioactiveTitle': 'Radioactive element',
        'table.cardAria': '{name} ({symbol}), atomic number {z}',
        'table.antiquity': 'Antiquity',
        'table.stateAtTemp': '{state} at {temp} K',
        'table.electronegativity': 'Electroneg.',
        'table.meltingBoiling': 'Melting / Boiling',
        'table.blockShells': 'Block / Shells',
        'table.discovery': 'Discovery',
        'table.tooltipConfig': 'Config',
        'table.tooltipPhase': 'Phase ({temp} K)',
        'table.tooltipMassHint': 'Mass: {mass} u · Click for full profile',
        'table.legendCategories': 'Chemical Categories',
        'table.legendElectroneg': 'Electronegativity (Pauling Scale)',
        'table.legendEnLow': '0.7 – 1.2 (Low)',
        'table.legendEnMid': '1.2 – 2.0 (Medium)',
        'table.legendEnHigh': '2.0 – 3.0 (High)',
        'table.legendEnVeryHigh': '3.0 – 4.0 (Very High)',
        'table.legendNoData': 'No data',
        'table.legendStateTitle': 'Physical State at {temp} K ({c} °C)',
        'table.stateSolid': 'Solid',
        'table.stateLiquid': 'Liquid',
        'table.stateGas': 'Gas',
        'table.stateUnknown': 'Unknown',
        'table.legendDiscovery': 'Discovery Era',
        'table.legendBlocks': 'Orbital Blocks',
        'table.blockS': 's-block',
        'table.blockP': 'p-block',
        'table.blockD': 'd-block',
        'table.blockF': 'f-block',
        'table.legendRadius': 'Atomic Radius (pm)',
        'table.radiusSmall': '30 – 100 pm (Small)',
        'table.radiusMid': '100 – 180 pm (Medium)',
        'table.radiusLarge': '180 – 260 pm (Large)',
        'table.radiusVeryLarge': '260 – 348 pm (Very Large)',
        'table.advancedFiltersOpen': 'Advanced Filters ▲',
        'table.advancedFiltersClosed': 'Advanced Filters ▼'
      },
      {
        'table.lanthanides': 'Lantánidos',
        'table.actinides': 'Actínidos',
        'table.radioactiveTitle': 'Elemento radiactivo',
        'table.cardAria': '{name} ({symbol}), número atómico {z}',
        'table.antiquity': 'Antigüedad',
        'table.stateAtTemp': '{state} a {temp} K',
        'table.electronegativity': 'Electroneg.',
        'table.meltingBoiling': 'Fusión / Ebull.',
        'table.blockShells': 'Bloque / Capas',
        'table.discovery': 'Descubrimiento',
        'table.tooltipConfig': 'Config',
        'table.tooltipPhase': 'Fase ({temp} K)',
        'table.tooltipMassHint': 'Masa: {mass} u · Clic para ficha completa',
        'table.legendCategories': 'Categorías Químicas',
        'table.legendElectroneg': 'Electronegatividad (Escala de Pauling)',
        'table.legendEnLow': '0.7 – 1.2 (Baja)',
        'table.legendEnMid': '1.2 – 2.0 (Media)',
        'table.legendEnHigh': '2.0 – 3.0 (Alta)',
        'table.legendEnVeryHigh': '3.0 – 4.0 (Muy Alta)',
        'table.legendNoData': 'Sin datos',
        'table.legendStateTitle': 'Estado Físico a {temp} K ({c} °C)',
        'table.stateSolid': 'Sólido',
        'table.stateLiquid': 'Líquido',
        'table.stateGas': 'Gas',
        'table.stateUnknown': 'Desconocido',
        'table.legendDiscovery': 'Época de Descubrimiento',
        'table.legendBlocks': 'Bloques Orbitales',
        'table.blockS': 'Bloque s',
        'table.blockP': 'Bloque p',
        'table.blockD': 'Bloque d',
        'table.blockF': 'Bloque f',
        'table.legendRadius': 'Radio Atómico (pm)',
        'table.radiusSmall': '30 – 100 pm (Pequeño)',
        'table.radiusMid': '100 – 180 pm (Medio)',
        'table.radiusLarge': '180 – 260 pm (Grande)',
        'table.radiusVeryLarge': '260 – 348 pm (Muy Grande)',
        'table.advancedFiltersOpen': 'Filtros Avanzados ▲',
        'table.advancedFiltersClosed': 'Filtros Avanzados ▼'
      }
    );
  }

  const PeriodicTableUI = (function () {
    let currentColorMode = 'category';
    let elementMap = new Map();
    let tooltipEl = null;
    let lastPreviewElementId = null;

    function getTemperatureK() {
      const rawTemp = AppStore.getState().temperatureK;
      return (rawTemp === 0 || Number.isFinite(rawTemp)) ? rawTemp : 298;
    }

    function syncAdvancedFilterToggleLabel() {
      const toggleBtn = document.getElementById('toggle-advanced-filters');
      const advPanel = document.getElementById('advanced-filters');
      if (!toggleBtn || !advPanel) return;
      toggleBtn.textContent = advPanel.classList.contains('hidden')
        ? I18n.t('table.advancedFiltersClosed')
        : I18n.t('table.advancedFiltersOpen');
    }

    /**
     * Renders the complete IUPAC grid (Groups 1-18, Periods 1-7, Preview Card, and f-block series)
     */
    function render() {
      const database = AppStore.getState().database;
      if (!database || !database.elementos) return;

      const elements = I18n.getLocalizedList('elementos', database.elementos);
      const grid = document.getElementById('periodic-table-grid');
      if (!grid) return;

      grid.innerHTML = '';
      elementMap = new Map();
      elements.forEach(el => elementMap.set(String(el.element_id), el));

      // 1. Group Headers (Row 1, Columns 2..19)
      for (let g = 1; g <= 18; g++) {
        const gh = document.createElement('div');
        gh.className = 'grid-group-header';
        gh.textContent = g;
        gh.style.gridColumn = g + 1;
        gh.style.gridRow = 1;
        grid.appendChild(gh);
      }

      // 2. Period Labels (Column 1, Rows 2..8)
      for (let p = 1; p <= 7; p++) {
        const ph = document.createElement('div');
        ph.className = 'grid-period-header';
        ph.textContent = p;
        ph.style.gridColumn = 1;
        ph.style.gridRow = p + 1;
        grid.appendChild(ph);
      }

      // 3. Interactive Preview Card in the central gap (Rows 2..4, Columns 5..13)
      const previewCard = document.createElement('div');
      previewCard.id = 'table-preview-card';
      grid.appendChild(previewCard);
      const initialPreview = (lastPreviewElementId && elementMap.get(String(lastPreviewElementId)))
        || elements.find(e => Number(e.element_id) === 6)
        || elements[0];
      updatePreviewCard(initialPreview);

      // 4. Lanthanide (57-71) and Actinide (89-103) series markers in Column 4 (Group 3 + 1 offset)
      const lanMarker = document.createElement('div');
      lanMarker.className = 'series-marker-cell';
      lanMarker.style.gridColumn = 4;
      lanMarker.style.gridRow = 7;
      lanMarker.innerHTML = `<strong>57–71</strong><span>${ToastUI.escapeHtml(I18n.t('table.lanthanides'))}</span>`;
      lanMarker.addEventListener('click', () => filterByCategoryShortcut('lanthanide'));
      grid.appendChild(lanMarker);

      const actMarker = document.createElement('div');
      actMarker.className = 'series-marker-cell';
      actMarker.style.gridColumn = 4;
      actMarker.style.gridRow = 8;
      actMarker.innerHTML = `<strong>89–103</strong><span>${ToastUI.escapeHtml(I18n.t('table.actinides'))}</span>`;
      actMarker.addEventListener('click', () => filterByCategoryShortcut('actinide'));
      grid.appendChild(actMarker);

      // 5. Render all 118 element cards
      elements.forEach(element => {
        const card = createElementCard(element);
        grid.appendChild(card);
      });

      setColorMode(currentColorMode);
      applyFilters();
      syncAdvancedFilterToggleLabel();
    }

    function createElementCard(element) {
      const id = Number(element.element_id);
      const card = document.createElement('div');
      card.className = `element-card ${ChemUtils.getCategoryClass(element.category)}`;

      // IUPAC coordinates with offset (+1 col for period label, +1 row for group header)
      let col = Number(element.group_number) + 1;
      let row = Number(element.period_number) + 1;

      if (id >= 57 && id <= 71) {
        row = 10;
        col = (id - 54) + 1; // La at col 4 (group 3) .. Lu at col 18
      } else if (id >= 89 && id <= 103) {
        row = 11;
        col = (id - 86) + 1;
      }

      card.style.gridColumn = col;
      card.style.gridRow = row;

      const isRad = ChemUtils.isRadioactiveElement(id);
      const displayName = I18n.getElementName(element);
      const radTitle = ToastUI.escapeHtml(I18n.t('table.radioactiveTitle'));

      card.innerHTML = `
      <div class="card-top-row">
        <span class="atomic-number">${id}</span>
        ${isRad ? `<span class="rad-dot" title="${radTitle}">☢</span>` : ''}
      </div>
      <span class="symbol">${element.symbol}</span>
      <span class="name">${ToastUI.escapeHtml(displayName)}</span>
      <span class="mass">${parseFloat(element.atomic_mass || 0).toFixed(2)}</span>
    `;

      card.dataset.elementId = id;
      card.dataset.category = ChemUtils.normalizeCategory(element.category);
      card.dataset.state = String(element.state_at_stp || 'unknown').toLowerCase();
      card.dataset.block = String(element.block || '').toLowerCase();
      card.dataset.period = String(element.period_number || '');
      card.dataset.radioactive = isRad ? 'true' : 'false';

      card.addEventListener('click', () => ElementModalUI.open(id));
      card.addEventListener('mouseenter', (e) => {
        updatePreviewCard(element);
        showTooltip(e, element);
      });
      card.addEventListener('mouseleave', hideTooltip);
      card.addEventListener('focus', () => updatePreviewCard(element));
      card.addEventListener('dragstart', (e) => e.preventDefault());

      card.setAttribute('role', 'gridcell');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', I18n.t('table.cardAria', {
        name: displayName,
        symbol: element.symbol,
        z: id
      }));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          ElementModalUI.open(id);
        }
      });

      return card;
    }

    /**
     * Updates the central preview card with real-time info (including phase at current temperature)
     */
    function updatePreviewCard(element) {
      const preview = document.getElementById('table-preview-card');
      if (!preview || !element) return;

      lastPreviewElementId = element.element_id;
      const tempK = getTemperatureK();
      const phase = ChemUtils.getElementStateAtTemp(element, tempK);
      const catColor = ChemUtils.getCategoryColor(element.category);
      const hist = I18n.getLocalizedRecord('historia', AppStore.getRelated('historia', element.element_id));
      const discYear = element.discovery_year !== undefined && element.discovery_year !== ''
        ? Number(element.discovery_year)
        : Number(hist?.discovery_year || 0);
      const discLabel = discYear === 0 ? I18n.t('table.antiquity') : discYear;

      const primaryName = I18n.getElementName(element);
      const secondaryName = I18n.getSecondaryElementName(element);
      const stateBadgeText = I18n.t('table.stateAtTemp', {
        state: ChemUtils.translateState(phase),
        temp: tempK
      });

      preview.innerHTML = `
      <div class="preview-tile" style="border-color:${catColor};background:${catColor}18;">
        <span class="preview-z">${element.element_id}</span>
        <span class="preview-sym" style="color:${catColor};">${element.symbol}</span>
        <span class="preview-mass">${parseFloat(element.atomic_mass || 0).toFixed(3)} u</span>
      </div>
      <div class="preview-details">
        <div class="preview-header-row">
          <span class="preview-name">${ToastUI.escapeHtml(primaryName)}</span>
          ${secondaryName ? `<span style="color:var(--text-muted);font-size:0.86rem;font-style:italic;">(${ToastUI.escapeHtml(secondaryName)})</span>` : ''}
          <span class="preview-badge" style="color:${catColor};border-color:${catColor}55;background:${catColor}18;">${ToastUI.escapeHtml(ChemUtils.getCategoryName(element.category))}</span>
          <span class="preview-badge">${ChemUtils.getStateIcon(phase)} ${ToastUI.escapeHtml(stateBadgeText)}</span>
        </div>
        <div class="preview-metrics">
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.electronegativity'))}</span>
            <span class="preview-metric-val">${element.electronegativity || 'N/A'}</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.meltingBoiling'))}</span>
            <span class="preview-metric-val">${element.melting_point || '--'} / ${element.boiling_point || '--'} K</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.blockShells'))}</span>
            <span class="preview-metric-val">${String(element.block || '-').toUpperCase()} · ${element.electron_shells || '--'}</span>
          </div>
          <div class="preview-metric">
            <span class="preview-metric-lbl">${ToastUI.escapeHtml(I18n.t('table.discovery'))}</span>
            <span class="preview-metric-val">${discLabel}</span>
          </div>
        </div>
      </div>
    `;
    }

    function showTooltip(event, element) {
      if (!tooltipEl) {
        tooltipEl = document.createElement('div');
        tooltipEl.id = 'element-tooltip';
        tooltipEl.className = 'tooltip';
        document.body.appendChild(tooltipEl);
      }

      const tempK = getTemperatureK();
      const phase = ChemUtils.getElementStateAtTemp(element, tempK);
      const primaryName = I18n.getElementName(element);
      const massFormatted = parseFloat(element.atomic_mass || 0).toFixed(3);

      tooltipEl.innerHTML = `
      <strong>${ToastUI.escapeHtml(primaryName)} (${element.symbol}) · Z=${element.element_id}</strong>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipConfig'))}: <span class="mono">${ChemUtils.formatElectronConfig(element.electron_config)}</span></div>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipPhase', { temp: tempK }))}: ${ChemUtils.getStateIcon(phase)} ${ToastUI.escapeHtml(ChemUtils.translateState(phase))}</div>
      <div>${ToastUI.escapeHtml(I18n.t('table.tooltipMassHint', { mass: massFormatted }))}</div>
    `;

      tooltipEl.style.display = 'block';
      tooltipEl.style.opacity = '0';

      const rect = event.currentTarget.getBoundingClientRect();
      const tRect = tooltipEl.getBoundingClientRect();

      let top = rect.bottom + 8;
      let left = rect.left + rect.width / 2 - tRect.width / 2;
      if (left + tRect.width > window.innerWidth - 10) left = window.innerWidth - tRect.width - 10;
      if (left < 10) left = 10;
      if (top + tRect.height > window.innerHeight - 10) top = rect.top - tRect.height - 8;

      tooltipEl.style.top = top + 'px';
      tooltipEl.style.left = left + 'px';
      requestAnimationFrame(() => { if (tooltipEl) tooltipEl.style.opacity = '1'; });
    }

    function hideTooltip() {
      if (tooltipEl) tooltipEl.style.display = 'none';
    }

    function setColorMode(mode) {
      currentColorMode = mode;
      const cards = document.querySelectorAll('.element-card');
      const tempK = getTemperatureK();

      cards.forEach(card => {
        const el = elementMap.get(card.dataset.elementId);
        if (!el) return;

        const wasDimmed = card.classList.contains('element-dimmed');
        card.className = `element-card ${wasDimmed ? 'element-dimmed' : ''}`;
        card.style.background = '';
        card.style.borderColor = '';

        switch (mode) {
          case 'category':
            card.classList.add(ChemUtils.getCategoryClass(el.category));
            break;
          case 'electronegativity':
            applyGradientColor(card, el.electronegativity, 0.7, 4.0, 220, 0);
            break;
          case 'state':
            applyStateColor(card, ChemUtils.getElementStateAtTemp(el, tempK));
            break;
          case 'discovery': {
            const hist = AppStore.getRelated('historia', el.element_id);
            const yr = (el.discovery_year !== undefined && el.discovery_year !== '')
              ? Number(el.discovery_year)
              : Number(hist?.discovery_year ?? NaN);
            if (Number.isNaN(yr)) {
              card.style.background = 'rgba(30, 41, 59, 0.85)';
            } else if (yr === 0) {
              card.style.background = 'linear-gradient(145deg, rgba(245, 158, 11, 0.35), rgba(15, 23, 42, 0.9))';
              card.style.borderColor = '#f59e0b';
            } else {
              applyGradientColor(card, yr, 1669, 2010, 35, 270);
            }
            break;
          }
          case 'block': {
            const blockColors = { s: '#fb7185', p: '#38bdf8', d: '#c084fc', f: '#facc15' };
            const c = blockColors[String(el.block || '').toLowerCase()] || '#64748b';
            card.style.background = `linear-gradient(145deg, ${c}38, rgba(15, 23, 42, 0.9))`;
            card.style.borderColor = `${c}88`;
            break;
          }
          case 'atomic_radius':
            applyGradientColor(card, el.atomic_radius, 30, 348, 195, 330);
            break;
        }
      });

      renderLegend(mode);
    }

    function applyGradientColor(card, val, min, max, hueStart, hueEnd) {
      const num = parseFloat(val);
      if (Number.isNaN(num) || num <= 0) {
        card.style.background = 'rgba(30, 41, 59, 0.8)';
        card.style.borderColor = 'rgba(148, 163, 184, 0.2)';
        return;
      }
      const t = Math.max(0, Math.min(1, (num - min) / (max - min)));
      const hue = Math.round(hueStart + (hueEnd - hueStart) * t);
      card.style.background = `linear-gradient(145deg, hsla(${hue}, 82%, 52%, 0.32), rgba(15, 23, 42, 0.92))`;
      card.style.borderColor = `hsla(${hue}, 82%, 60%, 0.65)`;
    }

    function applyStateColor(card, phase) {
      const colors = { solid: '#38bdf8', liquid: '#fb7185', gas: '#34d399', unknown: '#64748b' };
      const c = colors[phase] || colors.unknown;
      card.style.background = `linear-gradient(145deg, ${c}38, rgba(15, 23, 42, 0.92))`;
      card.style.borderColor = `${c}88`;
    }

    /**
     * Unified filters with visual dimming (.element-dimmed) to preserve the IUPAC layout
     */
    function applyFilters() {
      const state = AppStore.getState();
      const { category, state: physState, block, period, radioactive } = state.filters;
      const tempK = getTemperatureK();

      const cards = document.querySelectorAll('.element-card');
      let visibleCount = 0;

      cards.forEach(card => {
        const el = elementMap.get(card.dataset.elementId);
        if (!el) return;

        let matches = true;
        const dynamicPhase = ChemUtils.getElementStateAtTemp(el, tempK);
        card.dataset.state = dynamicPhase;

        if (physState !== 'all' && dynamicPhase !== physState) matches = false;
        if (category !== 'all' && card.dataset.category !== category) matches = false;
        if (block !== 'all' && card.dataset.block !== block) matches = false;
        if (period !== 'all' && card.dataset.period !== String(period)) matches = false;
        if (radioactive === true && card.dataset.radioactive !== 'true') matches = false;

        card.classList.toggle('element-dimmed', !matches);
        if (matches) visibleCount++;
      });

      const badge = document.getElementById('visible-elements-badge');
      if (badge) {
        badge.textContent = `${visibleCount} / ${cards.length}`;
        badge.style.borderColor = visibleCount < cards.length ? 'var(--accent-orange)' : 'rgba(56,189,248,0.3)';
        badge.style.color = visibleCount < cards.length ? 'var(--accent-orange)' : 'var(--accent-cyan)';
      }
    }

    function filterByCategoryShortcut(catKey) {
      const catSelect = document.getElementById('filter-category');
      const current = AppStore.getState().filters.category;
      const nextCat = current === catKey ? 'all' : catKey;
      if (catSelect) catSelect.value = nextCat;
      AppStore.setState({ filters: { ...AppStore.getState().filters, category: nextCat } });
      applyFilters();
      renderLegend(currentColorMode);
    }

    function renderLegend(mode) {
      const legendContainer = document.querySelector('#legend .legend-items');
      const legendTitle = document.querySelector('#legend h3');
      if (!legendContainer) return;

      const activeMode = mode || currentColorMode;
      let title = I18n.t('table.legendCategories');
      let items = [];

      if (activeMode === 'category') {
        items = ChemUtils.getCategoryEntries().map(e => ({
          name: e.plural,
          color: e.color,
          filterKey: 'category',
          filterVal: e.key
        }));
      } else if (activeMode === 'electronegativity') {
        title = I18n.t('table.legendElectroneg');
        items = [
          { name: I18n.t('table.legendEnLow'), color: 'hsl(220, 82%, 52%)' },
          { name: I18n.t('table.legendEnMid'), color: 'hsl(145, 82%, 52%)' },
          { name: I18n.t('table.legendEnHigh'), color: 'hsl(65, 82%, 52%)' },
          { name: I18n.t('table.legendEnVeryHigh'), color: 'hsl(0, 82%, 52%)' },
          { name: I18n.t('table.legendNoData'), color: '#334155' }
        ];
      } else if (activeMode === 'state') {
        const tempK = getTemperatureK();
        title = I18n.t('table.legendStateTitle', { temp: tempK, c: Math.round(tempK - 273.15) });
        items = [
          { name: I18n.t('table.stateSolid'), color: '#38bdf8', filterKey: 'state', filterVal: 'solid' },
          { name: I18n.t('table.stateLiquid'), color: '#fb7185', filterKey: 'state', filterVal: 'liquid' },
          { name: I18n.t('table.stateGas'), color: '#34d399', filterKey: 'state', filterVal: 'gas' },
          { name: I18n.t('table.stateUnknown'), color: '#64748b' }
        ];
      } else if (activeMode === 'discovery') {
        title = I18n.t('table.legendDiscovery');
        items = [
          { name: I18n.t('table.antiquity'), color: '#f59e0b' },
          { name: '1669 – 1800', color: 'hsl(60, 82%, 52%)' },
          { name: '1800 – 1900', color: 'hsl(150, 82%, 52%)' },
          { name: '1900 – 1960', color: 'hsl(210, 82%, 52%)' },
          { name: '1960 – 2010', color: 'hsl(270, 82%, 52%)' }
        ];
      } else if (activeMode === 'block') {
        title = I18n.t('table.legendBlocks');
        items = [
          { name: I18n.t('table.blockS'), color: '#fb7185', filterKey: 'block', filterVal: 's' },
          { name: I18n.t('table.blockP'), color: '#38bdf8', filterKey: 'block', filterVal: 'p' },
          { name: I18n.t('table.blockD'), color: '#c084fc', filterKey: 'block', filterVal: 'd' },
          { name: I18n.t('table.blockF'), color: '#facc15', filterKey: 'block', filterVal: 'f' }
        ];
      } else if (activeMode === 'atomic_radius') {
        title = I18n.t('table.legendRadius');
        items = [
          { name: I18n.t('table.radiusSmall'), color: 'hsl(195, 82%, 52%)' },
          { name: I18n.t('table.radiusMid'), color: 'hsl(245, 82%, 52%)' },
          { name: I18n.t('table.radiusLarge'), color: 'hsl(295, 82%, 52%)' },
          { name: I18n.t('table.radiusVeryLarge'), color: 'hsl(330, 82%, 52%)' }
        ];
      }

      if (legendTitle) legendTitle.textContent = title;
      const filters = AppStore.getState().filters;

      legendContainer.innerHTML = items.map(item => {
        const isActive = item.filterKey && filters[item.filterKey] === item.filterVal;
        return `
        <div class="legend-item ${isActive ? 'active' : ''}"
             data-fkey="${item.filterKey || ''}"
             data-fval="${item.filterVal || ''}">
          <div class="legend-color" style="background:${item.color}"></div>
          <span>${ToastUI.escapeHtml(item.name)}</span>
        </div>
      `;
      }).join('');

      legendContainer.querySelectorAll('.legend-item').forEach(el => {
        const fkey = el.dataset.fkey;
        const fval = el.dataset.fval;
        if (!fkey) return;

        el.addEventListener('click', () => {
          if (fkey === 'category') filterByCategoryShortcut(fval);
          else if (fkey === 'block') {
            const sel = document.getElementById('filter-block');
            const next = filters.block === fval ? 'all' : fval;
            if (sel) sel.value = next;
            AppStore.setState({ filters: { ...AppStore.getState().filters, block: next } });
            applyFilters();
            renderLegend(currentColorMode);
          } else if (fkey === 'state') {
            const next = filters.state === fval ? 'all' : fval;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === next));
            AppStore.setState({ filters: { ...AppStore.getState().filters, state: next } });
            applyFilters();
            renderLegend(currentColorMode);
          }
        });
      });
    }

    function refreshPreviewIfActive() {
      if (lastPreviewElementId && elementMap.has(String(lastPreviewElementId))) {
        updatePreviewCard(elementMap.get(String(lastPreviewElementId)));
      }
    }

    return { render, setColorMode, applyFilters, updatePreviewCard, refreshPreviewIfActive, syncAdvancedFilterToggleLabel };
  })();

  /**
   * Configures filter controls, color mode selector, and Thermal Simulator
   */
  function setupPeriodicTableFilters() {
    const colorModeSelect = document.getElementById('color-mode');
    if (colorModeSelect) {
      colorModeSelect.addEventListener('change', (e) => PeriodicTableUI.setColorMode(e.target.value));
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cur = AppStore.getState().filters;
        AppStore.setState({ filters: { ...cur, state: btn.dataset.filter } });
        PeriodicTableUI.applyFilters();
      });
    });

    // Temperature Simulator (0 K - 6000 K)
    const tempSlider = document.getElementById('temp-slider');
    const tempDisplay = document.getElementById('temp-display');
    const tempPresetBtns = document.querySelectorAll('.temp-preset-btn');

    function updateTemperature(valK) {
      const parsed = parseInt(valK, 10);
      const T = Math.max(0, Math.min(6000, Number.isNaN(parsed) ? 298 : parsed));
      const C = Math.round(T - 273.15);
      if (tempSlider) tempSlider.value = T;
      if (tempDisplay) tempDisplay.textContent = `${T} K (${C} °C)`;
      tempPresetBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.temp) === T));

      AppStore.setState({ temperatureK: T });
      if (colorModeSelect && colorModeSelect.value === 'state') {
        PeriodicTableUI.setColorMode('state');
      }
      PeriodicTableUI.applyFilters();
      PeriodicTableUI.refreshPreviewIfActive();
    }

    if (tempSlider) {
      tempSlider.addEventListener('input', (e) => updateTemperature(e.target.value));
    }
    tempPresetBtns.forEach(btn => {
      btn.addEventListener('click', () => updateTemperature(btn.dataset.temp));
    });

    // Advanced Filters
    const toggleBtn = document.getElementById('toggle-advanced-filters');
    const advPanel = document.getElementById('advanced-filters');
    if (toggleBtn && advPanel) {
      toggleBtn.addEventListener('click', () => {
        advPanel.classList.toggle('hidden');
        PeriodicTableUI.syncAdvancedFilterToggleLabel();
      });
    }

    const catSel = document.getElementById('filter-category');
    const blkSel = document.getElementById('filter-block');
    const perSel = document.getElementById('filter-period');
    const radChk = document.getElementById('filter-radioactive');
    const resetBtn = document.getElementById('reset-filters-btn');

    const syncAdvancedFilters = () => {
      const cur = AppStore.getState().filters;
      AppStore.setState({
        filters: {
          ...cur,
          category: catSel ? catSel.value : 'all',
          block: blkSel ? blkSel.value : 'all',
          period: perSel ? perSel.value : 'all',
          radioactive: radChk ? radChk.checked : false
        }
      });
      PeriodicTableUI.applyFilters();
    };

    catSel?.addEventListener('change', syncAdvancedFilters);
    blkSel?.addEventListener('change', syncAdvancedFilters);
    perSel?.addEventListener('change', syncAdvancedFilters);
    radChk?.addEventListener('change', syncAdvancedFilters);

    resetBtn?.addEventListener('click', () => {
      if (catSel) catSel.value = 'all';
      if (blkSel) blkSel.value = 'all';
      if (perSel) perSel.value = 'all';
      if (radChk) radChk.checked = false;

      filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
      if (colorModeSelect) colorModeSelect.value = 'category';

      AppStore.setState({
        filters: { category: 'all', state: 'all', block: 'all', period: 'all', radioactive: false }
      });
      updateTemperature(298);
      PeriodicTableUI.setColorMode('category');
      PeriodicTableUI.applyFilters();
    });
  }
