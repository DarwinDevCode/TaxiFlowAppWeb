// App JS - SPA behavior mínimo
document.addEventListener('DOMContentLoaded',()=>{
  // elementos
  const content = document.getElementById('content');
  const navLinks = Array.from(document.querySelectorAll('#sidebar .nav-link'));
  const toggleBtn = document.getElementById('toggleSidebar');
  const sidebar = document.getElementById('sidebar');

  function setActive(page){
    navLinks.forEach(a=>a.classList.toggle('active', a.dataset.page===page));
  }

  function formatDate(iso){
    const d = new Date(iso);
    return d.toLocaleString();
  }

  function renderDashboard(){
    setActive('dashboard');
    content.innerHTML = `
      <div class="d-flex gap-3 mb-3">
        <div class="card card-sm flex-fill p-3">
          <div class="stat-title">Viajes (últimos 30 registros)</div>
          <div class="stat-value">${MOCK.trips.length}</div>
        </div>
        <div class="card card-sm flex-fill p-3">
          <div class="stat-title">Ingresos aproximados</div>
          <div class="stat-value">$${MOCK.trips.reduce((s,t)=>s+parseFloat(t.total_amount),0).toFixed(2)}</div>
        </div>
        <div class="card card-sm flex-fill p-3">
          <div class="stat-title">Zonas únicas</div>
          <div class="stat-value">${new Set(MOCK.taxi_zones.map(z=>z.zone_id)).size}</div>
        </div>
      </div>

      <div class="row">
        <div class="col-lg-7 mb-3">
          <div class="card card-sm p-3">
            <h6>Viajes por día (mock)</h6>
            <canvas id="chartTrips" height="140"></canvas>
          </div>
        </div>
        <div class="col-lg-5 mb-3">
          <div class="card card-sm p-3">
            <h6>Distribución por tipo de pago</h6>
            <canvas id="chartPayments" height="140"></canvas>
          </div>
        </div>
      </div>

      <div class="card card-sm p-3 mt-3">
        <h6 class="mb-3">Últimos viajes</h6>
        <div class="table-responsive">
          <table class="table table-sm">
            <thead><tr><th>ID</th><th>Pickup</th><th>Dropoff</th><th>Pickup zone</th><th>Dropoff zone</th><th>Total</th></tr></thead>
            <tbody>
              ${MOCK.trips.slice(0,8).map(t=>`<tr><td>${t.trip_id}</td><td>${formatDate(t.pickup_datetime)}</td><td>${formatDate(t.dropoff_datetime)}</td><td>${t.pickup_zone}</td><td>${t.dropoff_zone}</td><td>$${t.total_amount}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // charts
    const ctx = document.getElementById('chartTrips').getContext('2d');
    const days = {};
    MOCK.trips.forEach(t=>{
      const d = new Date(t.pickup_datetime).toLocaleDateString(); days[d]=(days[d]||0)+1;
    });
    const labels = Object.keys(days).slice(-10);
    const data = labels.map(l=>days[l]);
    new Chart(ctx,{type:'bar',data:{labels, datasets:[{label:'Viajes',data,backgroundColor:'#0d6efd'}]},options:{plugins:{legend:{display:false}}}});

    const ctx2 = document.getElementById('chartPayments').getContext('2d');
    const paymentCounts = {};
    MOCK.trips.forEach(t=>{paymentCounts[t.payment_type]=(paymentCounts[t.payment_type]||0)+1});
    new Chart(ctx2,{type:'doughnut',data:{labels:Object.keys(paymentCounts),datasets:[{data:Object.values(paymentCounts),backgroundColor:['#0d6efd','#6c757d','#adb5bd']}]},options:{plugins:{legend:{position:'bottom'}}}});
  }

  function renderTrips(){
    setActive('trips');
    content.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="m-0">Gestión de Viajes</h5>
        <div>
          <button id="btnNewTrip" class="btn btn-primary btn-sm">+ Registrar viaje</button>
        </div>
      </div>
      <div class="card card-sm p-3 mb-3">
        <div class="row g-2 filter-row">
          <div class="col-md-3"><input id="filterFrom" type="date" class="form-control"></div>
          <div class="col-md-3"><input id="filterTo" type="date" class="form-control"></div>
          <div class="col-md-3"><select id="filterZone" class="form-select"><option value="">Todas las zonas</option>${MOCK.taxi_zones.map(z=>`<option value="${z.zone_name}">${z.zone_name}</option>`).join('')}</select></div>
          <div class="col-md-3 d-flex gap-2"><button id="applyFilters" class="btn btn-outline-secondary btn-sm">Aplicar</button><button id="clearFilters" class="btn btn-light btn-sm">Limpiar</button></div>
        </div>
      </div>

      <div class="card card-sm p-3">
        <div class="table-responsive">
          <table id="tripsTable" class="table table-hover table-sm align-middle">
            <thead><tr><th>ID</th><th>Pickup</th><th>Dropoff</th><th>Pickup zone</th><th>Dropoff zone</th><th>Passengers</th><th>Total</th><th>Status</th><th></th></tr></thead>
            <tbody>${MOCK.trips.map(t=>{
              const badge = t.status_name==='COMPLETED'?'<span class="badge bg-success">COMPLETED</span>':(t.status_name==='CANCELLED'?'<span class="badge bg-danger">CANCELLED</span>':'<span class="badge bg-warning text-dark">IN_PROGRESS</span>');
              return `<tr data-id="${t.trip_id}"><td>${t.trip_id}</td><td>${new Date(t.pickup_datetime).toLocaleString()}</td><td>${new Date(t.dropoff_datetime).toLocaleString()}</td><td>${t.pickup_zone}</td><td>${t.dropoff_zone}</td><td>${t.passenger_count}</td><td>$${t.total_amount}</td><td>${badge}</td><td><button class="btn btn-sm btn-outline-primary btn-edit">Editar</button></td></tr>`
            }).join('')}</tbody>
          </table>
        </div>
      </div>
    `;

    // hooks
    document.getElementById('btnNewTrip').addEventListener('click',()=>{
      openTripModal();
    });

    document.querySelectorAll('.btn-edit').forEach(btn=>btn.addEventListener('click',e=>{
      const id = +e.target.closest('tr').dataset.id; openTripModal(id);
    }));

    document.getElementById('applyFilters').addEventListener('click',()=>{
      const from = document.getElementById('filterFrom').value;
      const to = document.getElementById('filterTo').value;
      const zone = document.getElementById('filterZone').value;
      let filtered = MOCK.trips.slice();
      if(from) filtered = filtered.filter(t=> new Date(t.pickup_datetime) >= new Date(from));
      if(to) filtered = filtered.filter(t=> new Date(t.pickup_datetime) <= new Date(to+'T23:59:59'));
      if(zone) filtered = filtered.filter(t=> t.pickup_zone===zone || t.dropoff_zone===zone);
      const tbody = document.querySelector('#tripsTable tbody');
      tbody.innerHTML = filtered.map(t=>`<tr data-id="${t.trip_id}"><td>${t.trip_id}</td><td>${new Date(t.pickup_datetime).toLocaleString()}</td><td>${new Date(t.dropoff_datetime).toLocaleString()}</td><td>${t.pickup_zone}</td><td>${t.dropoff_zone}</td><td>${t.passenger_count}</td><td>$${t.total_amount}</td><td><button class="btn btn-sm btn-outline-primary btn-edit">Editar</button></td></tr>`).join('');
    });

    document.getElementById('clearFilters').addEventListener('click',()=>{document.getElementById('filterFrom').value='';document.getElementById('filterTo').value='';document.getElementById('filterZone').value='';renderTrips();});
  }

  function renderPayments(){
    setActive('payments');
    const total = MOCK.payments.reduce((s,p)=>s+parseFloat(p.payment_amount),0).toFixed(2);
    content.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-3"><h5 class="m-0">Pagos</h5><div><strong>Total:</strong> $${total}</div></div>
      <div class="card card-sm p-3">
        <div class="table-responsive">
          <table class="table table-sm"><thead><tr><th>ID Pago</th><th>Trip ID</th><th>Monto</th><th>Fecha</th></tr></thead>
            <tbody>${MOCK.payments.map(p=>`<tr><td>${p.payment_id}</td><td>${p.trip_id}</td><td>$${p.payment_amount}</td><td>${new Date(p.payment_date).toLocaleString()}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderReports(){
    setActive('reports');
    
    content.innerHTML = `
      <div class="mb-4">
        <h5 class="mb-3">Reportes y Estadísticas Operacionales</h5>
        <div class="card card-sm p-3 mb-3">
          <div class="row g-2 align-items-end">
            <div class="col-md-3">
              <label class="form-label small">Tipo de reporte</label>
              <select id="reportType" class="form-select form-select-sm">
                <option value="ingresos">Reporte de Ingresos</option>
                <option value="zonas">Análisis de Zonas</option>
                <option value="horarios">Análisis de Horarios</option>
                <option value="estadisticas">Estadísticas de Viajes</option>
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label small">Período desde</label>
              <input id="reportFromDate" type="date" class="form-control form-control-sm">
            </div>
            <div class="col-md-2">
              <label class="form-label small">Período hasta</label>
              <input id="reportToDate" type="date" class="form-control form-control-sm">
            </div>
            <div class="col-md-3">
              <label class="form-label small">Zona (opcional)</label>
              <select id="reportZone" class="form-select form-select-sm"><option value="">Todas las zonas</option>${MOCK.taxi_zones.map(z=>`<option value="${z.zone_name}">${z.zone_name}</option>`).join('')}</select>
            </div>
            <div class="col-md-2 d-flex gap-2">
              <button id="generateReport" class="btn btn-primary btn-sm">Generar</button>
              <button id="exportReport" class="btn btn-outline-secondary btn-sm">⬇️ Exportar</button>
            </div>
          </div>
        </div>
      </div>

      <div id="reportContent"></div>
    `;

    // Render initial report
    renderReportContent('ingresos');

    // Event listeners
    document.getElementById('reportType').addEventListener('change', (e)=>{
      renderReportContent(e.target.value);
    });

    document.getElementById('generateReport').addEventListener('click', ()=>{
      const type = document.getElementById('reportType').value;
      renderReportContent(type);
    });

    document.getElementById('exportReport').addEventListener('click', ()=>{
      alert('Exportación de reporte (mock): se descargará un archivo en formato CSV/PDF');
    });
  }

  function renderReportContent(type){
    const reportContent = document.getElementById('reportContent');
    
    if(type === 'ingresos'){
      // Ingresos por período y modalidad de pago
      const ingresosPorPago = {};
      MOCK.trips.forEach(t=>{
        const pt = t.payment_type;
        ingresosPorPago[pt] = (ingresosPorPago[pt]||0) + parseFloat(t.total_amount);
      });
      
      const totalIngresos = Object.values(ingresosPorPago).reduce((a,b)=>a+b,0).toFixed(2);
      
      reportContent.innerHTML = `
        <div class="row mb-3">
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Total de ingresos</div>
              <div class="stat-value">$${totalIngresos}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Viajes registrados</div>
              <div class="stat-value">${MOCK.trips.length}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Ingreso promedio por viaje</div>
              <div class="stat-value">$${(totalIngresos/MOCK.trips.length).toFixed(2)}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Modalidades de pago</div>
              <div class="stat-value">${Object.keys(ingresosPorPago).length}</div>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-6 mb-3">
            <div class="card card-sm p-3">
              <h6>Ingresos por modalidad de pago</h6>
              <canvas id="chartIngresosPago" height="200"></canvas>
            </div>
          </div>
          <div class="col-lg-6 mb-3">
            <div class="card card-sm p-3">
              <h6>Detalles de ingresos</h6>
              <div class="table-responsive">
                <table class="table table-sm"><thead><tr><th>Modalidad</th><th>Total ($)</th><th>% del total</th></tr></thead>
                  <tbody>
                    ${Object.entries(ingresosPorPago).map(([pay, amount])=>{
                      const pct = ((amount/totalIngresos)*100).toFixed(1);
                      return `<tr><td>${pay}</td><td>$${amount.toFixed(2)}</td><td>${pct}%</td></tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(()=>{
        const ctx = document.getElementById('chartIngresosPago').getContext('2d');
        new Chart(ctx,{type:'bar',data:{labels:Object.keys(ingresosPorPago),datasets:[{label:'Ingresos ($)',data:Object.values(ingresosPorPago),backgroundColor:['#0d6efd','#6c757d','#adb5bd']}]},options:{plugins:{legend:{display:false}}}});
      },100);
    }
    else if(type === 'zonas'){
      // Análisis de zonas con mayor demanda
      const zonaPickup = {};
      MOCK.trips.forEach(t=>{
        zonaPickup[t.pickup_zone] = (zonaPickup[t.pickup_zone]||0) + 1;
      });
      const topZonas = Object.entries(zonaPickup).sort((a,b)=>b[1]-a[1]).slice(0,10);
      
      reportContent.innerHTML = `
        <div class="card card-sm p-3 mb-3">
          <h6>Top 10 Zonas de recogida por volumen de viajes</h6>
          <canvas id="chartZonas" height="150"></canvas>
        </div>

        <div class="card card-sm p-3">
          <h6>Detalle de zonas</h6>
          <div class="table-responsive">
            <table class="table table-sm"><thead><tr><th>Zona</th><th>Viajes</th><th>% del total</th></tr></thead>
              <tbody>
                ${topZonas.map(([zona, count])=>{
                  const pct = ((count/MOCK.trips.length)*100).toFixed(1);
                  return `<tr><td>${zona}</td><td>${count}</td><td>${pct}%</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      
      setTimeout(()=>{
        const ctx = document.getElementById('chartZonas').getContext('2d');
        new Chart(ctx,{type:'bar',indexAxis:'y',data:{labels:topZonas.map(z=>z[0]),datasets:[{label:'Viajes',data:topZonas.map(z=>z[1]),backgroundColor:'#0d6efd'}]},options:{indexAxis:'y',plugins:{legend:{display:false}},scales:{x:{beginAtZero:true}}}});
      },100);
    }
    else if(type === 'horarios'){
      // Análisis de horarios con mayor tráfico
      const horasDist = {};
      MOCK.trips.forEach(t=>{
        const h = new Date(t.pickup_datetime).getHours();
        const hora = `${h.toString().padStart(2,'0')}:00`;
        horasDist[hora] = (horasDist[hora]||0) + 1;
      });
      const horasOrdenadas = Object.entries(horasDist).sort((a,b)=>a[0].localeCompare(b[0]));
      
      reportContent.innerHTML = `
        <div class="card card-sm p-3 mb-3">
          <h6>Distribución de viajes por hora del día</h6>
          <canvas id="chartHoras" height="200"></canvas>
        </div>

        <div class="card card-sm p-3">
          <h6>Análisis por hora</h6>
          <div class="table-responsive">
            <table class="table table-sm"><thead><tr><th>Hora</th><th>Cantidad de viajes</th><th>% del total</th></tr></thead>
              <tbody>
                ${horasOrdenadas.map(([hora, count])=>{
                  const pct = ((count/MOCK.trips.length)*100).toFixed(1);
                  return `<tr><td>${hora}</td><td>${count}</td><td>${pct}%</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      
      setTimeout(()=>{
        const ctx = document.getElementById('chartHoras').getContext('2d');
        new Chart(ctx,{type:'line',data:{labels:horasOrdenadas.map(h=>h[0]),datasets:[{label:'Viajes por hora',data:horasOrdenadas.map(h=>h[1]),borderColor:'#0d6efd',backgroundColor:'rgba(13,110,253,0.1)',tension:0.4}]},options:{plugins:{legend:{display:false}}}});
      },100);
    }
    else if(type === 'estadisticas'){
      // Estadísticas generales de viajes
      const distancias = MOCK.trips.map(t=>t.trip_distance);
      const tarifas = MOCK.trips.map(t=>parseFloat(t.total_amount));
      const duracionMinutos = MOCK.trips.map(t=>{
        const d1 = new Date(t.pickup_datetime);
        const d2 = new Date(t.dropoff_datetime);
        return (d2-d1)/(1000*60);
      });
      
      const promDist = (distancias.reduce((a,b)=>a+b,0)/distancias.length).toFixed(2);
      const promTarifa = (tarifas.reduce((a,b)=>a+b,0)/tarifas.length).toFixed(2);
      const promDuracion = (duracionMinutos.reduce((a,b)=>a+b,0)/duracionMinutos.length).toFixed(1);
      const maxDist = Math.max(...distancias).toFixed(2);
      const minDist = Math.min(...distancias).toFixed(2);
      
      reportContent.innerHTML = `
        <div class="row mb-3">
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Distancia promedio (km)</div>
              <div class="stat-value">${promDist}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Duración promedio (min)</div>
              <div class="stat-value">${promDuracion}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Tarifa promedio ($)</div>
              <div class="stat-value">${promTarifa}</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card card-sm p-3">
              <div class="stat-title">Rango de distancias</div>
              <div class="stat-value small-2">${minDist} - ${maxDist} km</div>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-6 mb-3">
            <div class="card card-sm p-3">
              <h6>Distribución de distancias</h6>
              <canvas id="chartDistancias" height="200"></canvas>
            </div>
          </div>
          <div class="col-lg-6 mb-3">
            <div class="card card-sm p-3">
              <h6>Distribución de tarifas</h6>
              <canvas id="chartTarifas" height="200"></canvas>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(()=>{
        const ctxDist = document.getElementById('chartDistancias').getContext('2d');
        new Chart(ctxDist,{type:'bar',data:{labels:['0-2km','2-5km','5-10km','10km+'],datasets:[{label:'Viajes',data:[
          distancias.filter(d=>d<=2).length,
          distancias.filter(d=>d>2&&d<=5).length,
          distancias.filter(d=>d>5&&d<=10).length,
          distancias.filter(d=>d>10).length
        ],backgroundColor:'#0d6efd'}]},options:{plugins:{legend:{display:false}}}});
        
        const ctxTarifa = document.getElementById('chartTarifas').getContext('2d');
        new Chart(ctxTarifa,{type:'bar',data:{labels:['<$10','$10-20','$20-30','$30+'],datasets:[{label:'Viajes',data:[
          tarifas.filter(t=>t<10).length,
          tarifas.filter(t=>t>=10&&t<20).length,
          tarifas.filter(t=>t>=20&&t<30).length,
          tarifas.filter(t=>t>=30).length
        ],backgroundColor:'#6c757d'}]},options:{plugins:{legend:{display:false}}}});
      },100);
    }
  }

  // Modal behavior
  const tripModalEl = document.getElementById('tripModal');
  const tripModal = new bootstrap.Modal(tripModalEl);
  function openTripModal(id){
    // populate selects
    const formVendor = document.getElementById('formVendor');
    const formPaymentType = document.getElementById('formPaymentType');
    const formPickupZone = document.getElementById('formPickupZone');
    const formDropoffZone = document.getElementById('formDropoffZone');
    formVendor.innerHTML = MOCK.vendors.map(v=>`<option value="${v.vendor_id}">${v.vendor_name}</option>`).join('');
    formPaymentType.innerHTML = MOCK.payment_types.map(p=>`<option value="${p.payment_type_id}">${p.payment_type_name}</option>`).join('');
    formPickupZone.innerHTML = MOCK.taxi_zones.map(z=>`<option value="${z.zone_id}">${z.zone_name}</option>`).join('');
    formDropoffZone.innerHTML = formPickupZone.innerHTML;

    if(id){
      const trip = MOCK.trips.find(t=>t.trip_id===id);
      if(trip){
        document.getElementById('formPickupDatetime').value = trip.pickup_datetime.slice(0,16);
        document.getElementById('formDropoffDatetime').value = trip.dropoff_datetime.slice(0,16);
        document.getElementById('formPassengers').value = trip.passenger_count;
        document.getElementById('formDistance').value = trip.trip_distance;
        document.getElementById('formTotal').value = trip.total_amount;
        formVendor.value = trip.vendor_id;
        formPaymentType.value = trip.payment_type_id;
      }
    } else {
      document.getElementById('tripForm').reset();
      document.getElementById('formPassengers').value = 1;
    }
    tripModal.show();
  }

  document.getElementById('saveTrip').addEventListener('click',()=>{
    // simple add to MOCK
    const newTrip = {
      trip_id: Date.now()%100000 + Math.floor(Math.random()*100),
      vendor_id: +document.getElementById('formVendor').value,
      vendor_name: MOCK.vendors.find(v=>v.vendor_id===Number(document.getElementById('formVendor').value)).vendor_name,
      pickup_datetime: document.getElementById('formPickupDatetime').value,
      dropoff_datetime: document.getElementById('formDropoffDatetime').value,
      passenger_count: +document.getElementById('formPassengers').value,
      trip_distance: +document.getElementById('formDistance').value,
      pickup_location_id: +document.getElementById('formPickupZone').value,
      pickup_zone: MOCK.taxi_zones.find(z=>z.zone_id===Number(document.getElementById('formPickupZone').value)).zone_name,
      dropoff_location_id: +document.getElementById('formDropoffZone').value,
      dropoff_zone: MOCK.taxi_zones.find(z=>z.zone_id===Number(document.getElementById('formDropoffZone').value)).zone_name,
      payment_type_id: +document.getElementById('formPaymentType').value,
      payment_type: MOCK.payment_types.find(p=>p.payment_type_id===Number(document.getElementById('formPaymentType').value)).payment_type_name,
      total_amount: (+document.getElementById('formTotal').value).toFixed(2),
      status_name: 'COMPLETED'
    };
    MOCK.trips.unshift(newTrip);
    MOCK.payments.unshift({payment_id:Date.now()%1000000, trip_id:newTrip.trip_id, payment_type_id:newTrip.payment_type_id, payment_amount:newTrip.total_amount, payment_date:newTrip.dropoff_datetime});
    tripModal.hide();
    renderTrips();
  });

  // global search
  document.getElementById('btnSearch').addEventListener('click',()=>{
    const q = document.getElementById('globalSearch').value.toLowerCase();
    if(!q) return; // simple behavior: search trips by id or zone
    const found = MOCK.trips.find(t=>String(t.trip_id).includes(q) || t.pickup_zone.toLowerCase().includes(q) || t.dropoff_zone.toLowerCase().includes(q));
    if(found){ renderTrips(); setTimeout(()=>{ const row = document.querySelector(`#tripsTable tr[data-id='${found.trip_id}']`); if(row) row.scrollIntoView({behavior:'smooth',block:'center'}); },150); }
    else alert('No se encontraron coincidencias (mock)');
  });

  // nav links
  navLinks.forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); const p=a.dataset.page; if(p==='dashboard') renderDashboard(); else if(p==='trips') renderTrips(); else if(p==='payments') renderPayments(); else if(p==='reports') renderReports(); else if(p==='logout') alert('Cerrar sesión (mock)'); }));

  toggleBtn.addEventListener('click',()=>{ sidebar.classList.toggle('show'); });

  // inicial
  renderDashboard();
});

