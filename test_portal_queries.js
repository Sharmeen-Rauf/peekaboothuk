const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  console.log("Simulating Portal Dashboard queries...\n");

  // Query 1: users table read role
  console.log("Query 1: users table select role...");
  const { data: userRole, error: userRoleError } = await supabase
    .from('users')
    .select('role')
    .limit(1);

  if (userRoleError) {
    console.error("❌ Query 1 Failed:", userRoleError);
  } else {
    console.log("✅ Query 1 Succeeded!", userRole);
  }

  // Query 2: bookings table select with relations
  console.log("\nQuery 2: bookings table with nested payments and booking_services...");
  const { data: bookings, error: bookingsError } = await supabase
    .from('bookings')
    .select(`
      *,
      payments(*),
      booking_services(*, service:services(*))
    `)
    .limit(1);

  if (bookingsError) {
    console.error("❌ Query 2 Failed:", bookingsError);
  } else {
    console.log("✅ Query 2 Succeeded!", bookings);
  }
}

run();
