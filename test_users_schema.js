const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Use service role key to bypass any RLS for schema checking
const supabaseService = createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function run() {
  console.log("Inspecting 'users' table schema via inserting a test user...");
  
  const testId = "00000000-0000-0000-0000-000000000000";
  
  // Try inserting a test row to see what columns are valid
  const { data, error } = await supabaseService
    .from('users')
    .upsert({
      id: testId,
      email: "test_schema_check@example.com",
      role: "client",
      full_name: "Test Schema Check"
    })
    .select();

  if (error) {
    console.error("Insert failed:", error);
  } else {
    console.log("Insert succeeded! Columns available in 'users':", Object.keys(data[0]));
    
    // Clean up
    await supabaseService.from('users').delete().eq('id', testId);
  }
}

run();
