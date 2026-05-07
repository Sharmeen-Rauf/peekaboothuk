const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function run() {
  // First list all users
  console.log("All users in database:");
  const { data: users } = await supabase.from('users').select('*');
  users.forEach(u => console.log(`  ${u.id} | ${u.full_name} | ${u.role}`));

  // Find the user with 'sharmeen' name or the specific email
  // Update the first 'sharmeen' to admin
  const sharmeen = users.find(u => u.full_name?.toLowerCase().includes('sharmeen'));
  
  if (sharmeen) {
    console.log(`\nUpdating ${sharmeen.full_name} (${sharmeen.id}) to admin...`);
    const { data, error } = await supabase
      .from('users')
      .update({ role: 'admin' })
      .eq('id', sharmeen.id)
      .select();
    
    if (error) {
      console.error("Update failed:", error);
    } else {
      console.log("✅ Updated successfully! New role:", data[0].role);
    }
  } else {
    console.log("\nNo 'sharmeen' user found. Updating first user to admin...");
    const { data, error } = await supabase
      .from('users')
      .update({ role: 'admin' })
      .eq('id', users[0].id)
      .select();
    
    if (error) console.error("Update failed:", error);
    else console.log("✅ Updated:", data[0]);
  }

  // Show final state
  console.log("\nFinal users:");
  const { data: finalUsers } = await supabase.from('users').select('*');
  finalUsers.forEach(u => console.log(`  ${u.id} | ${u.full_name} | ${u.role}`));
}

run();
