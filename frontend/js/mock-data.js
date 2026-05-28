// Mock data para TaxiFlow UI
window.MOCK = (function(){
  const vendors = [
    {vendor_id:1, vendor_name:'Yellow Taxi Co.'},
    {vendor_id:2, vendor_name:'City Cabs'}
  ];

  const payment_types = [
    {payment_type_id:1, payment_type_name:'Credit Card'},
    {payment_type_id:2, payment_type_name:'Cash'},
    {payment_type_id:3, payment_type_name:'No Charge'}
  ];

  const taxi_zones = [
    {zone_id:1, zone_name:'Chelsea', borough:'Manhattan'},
    {zone_id:2, zone_name:'Midtown', borough:'Manhattan'},
    {zone_id:3, zone_name:'JFK Airport', borough:'Queens'},
    {zone_id:4, zone_name:'Brooklyn Heights', borough:'Brooklyn'}
  ];

  // generar trips mock
  const trips = [];
  const now = new Date();
  const statuses = ['COMPLETED','CANCELLED','IN_PROGRESS'];
  for(let i=1;i<=30;i++){
    const pickup = new Date(now.getTime() - (Math.random()*7*24*3600*1000));
    const durationMin = Math.floor(5 + Math.random()*60);
    const dropoff = new Date(pickup.getTime() + durationMin*60000);
    const vendor = vendors[Math.floor(Math.random()*vendors.length)];
    const pt = payment_types[Math.floor(Math.random()*payment_types.length)];
    const pz = taxi_zones[Math.floor(Math.random()*taxi_zones.length)];
    const dz = taxi_zones[Math.floor(Math.random()*taxi_zones.length)];
    const dist = +(0.5 + Math.random()*15).toFixed(2);
    const fare = +(3 + dist*1.8 + Math.random()*6).toFixed(2);
    const status = statuses[Math.floor(Math.random()*statuses.length)];
    trips.push({
      trip_id:1000+i,
      vendor_id:vendor.vendor_id,
      vendor_name:vendor.vendor_name,
      pickup_datetime: pickup.toISOString(),
      dropoff_datetime: dropoff.toISOString(),
      passenger_count: Math.floor(1 + Math.random()*3),
      trip_distance: dist,
      pickup_location_id: pz.zone_id,
      pickup_zone: pz.zone_name,
      dropoff_location_id: dz.zone_id,
      dropoff_zone: dz.zone_name,
      payment_type_id: pt.payment_type_id,
      payment_type: pt.payment_type_name,
      total_amount: fare.toFixed(2),
      status_name: status
    });
  }

  const payments = trips.map(t=>({
    payment_id:2000+t.trip_id,
    trip_id:t.trip_id,
    payment_type_id:t.payment_type_id,
    payment_amount: t.total_amount,
    payment_date:t.dropoff_datetime
  }));

  const result = {vendors,payment_types,taxi_zones,trips,payments};
  // Exponer globalmente para la UI
  window.MOCK = result;
  return result;
})();

