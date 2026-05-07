const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function run() {
  // List all auth users with their emails
  const { data: { users }, error } = await supabase.auth.admin.listUsers();
  
  if (error) {
    console.error("Error:", error);
    return;
  }

  console.log("Auth users (with emails):");
  users.forEach(u => {
    console.log(`  ${u.id} | ${u.email} | created: ${u.created_at}`);
  });
}

run();
