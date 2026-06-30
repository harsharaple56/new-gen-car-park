// Maps PostgreSQL snake_case rows to the camelCase shapes the frontend expects.

const num = (v) => (v === null || v === undefined ? v : Number(v));

function toUser(r) {
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    email: r.email ?? undefined,
    role: r.role,
    avatarUrl: r.avatar_url ?? undefined,
    vehicleNumber: r.vehicle_number ?? undefined,
    bankOrUpi: r.bank_or_upi ?? undefined,
  };
}

function toSpot(r) {
  if (!r) return undefined;
  return {
    id: r.id,
    name: r.name,
    address: r.address,
    area: r.area,
    rating: num(r.rating),
    reviewsCount: num(r.reviews_count),
    pricePerHour: num(r.price_per_hour),
    pricePerDay: num(r.price_per_day),
    tags: r.tags ?? [],
    hasEvCharger: r.has_ev_charger,
    available: r.available,
    ownerId: r.owner_id,
    distanceKm: num(r.distance_km),
  };
}

function toOwnerSpot(r) {
  return {
    ...toSpot(r),
    active: r.active,
    bookingsToday: num(r.bookings_today),
    earnedToday: num(r.earned_today),
  };
}

function toCharger(r) {
  if (!r) return undefined;
  return {
    id: r.id,
    spotId: r.spot_id,
    connectorTypes: r.connector_types ?? [],
    power: r.power,
    ratePerKwh: num(r.rate_per_kwh),
    available: r.available,
  };
}

function toBooking(r) {
  if (!r) return undefined;
  return {
    id: r.id,
    refId: r.ref_id,
    spotId: r.spot_id,
    spotName: r.spot_name,
    userId: r.user_id,
    date: r.date,
    startTime: r.start_time,
    endTime: r.end_time,
    durationHrs: num(r.duration_hrs),
    vehicleNumber: r.vehicle_number,
    amount: num(r.amount),
    status: r.status,
  };
}

function toPayment(r) {
  return {
    id: r.id,
    bookingId: r.booking_id,
    amount: num(r.amount),
    method: r.method,
    status: r.status,
  };
}

function toReview(r) {
  return {
    id: r.id,
    spotId: r.spot_id,
    userName: r.user_name,
    rating: num(r.rating),
    text: r.text,
    createdAt: r.created_at,
  };
}

function toMessage(r) {
  return {
    id: r.id,
    fromMe: r.from_me,
    text: r.text,
    time: r.time,
  };
}

function toNotification(r) {
  return {
    id: r.id,
    title: r.title,
    desc: r.descr,
    time: r.time,
    accent: r.accent,
    read: r.read,
  };
}

function toBookingRequest(r) {
  return {
    id: r.id,
    name: r.name,
    car: r.car,
    time: r.time,
    spotName: r.spot_name,
    slot: r.slot,
    status: r.status,
  };
}

module.exports = {
  toUser,
  toSpot,
  toOwnerSpot,
  toCharger,
  toBooking,
  toPayment,
  toReview,
  toMessage,
  toNotification,
  toBookingRequest,
};
