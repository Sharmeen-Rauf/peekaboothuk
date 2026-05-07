const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  console.log("Checking Supabase tables...\n");
  
  // Test reading from 'users'
  const { data: usersData, error: usersError } = await supabase
    .from('users')
    .select('*')
    .limit(1);

  if (usersError) {
    console.error("Error reading from 'users' table:");
    console.error(JSON.stringify(usersError, null, 2));
  } else {
    console.log("Successfully connected to 'users' table!");
    console.log("Users sample:", usersData);
  }

  // Test reading from 'profiles' (just in case they have a profiles table)
  const { data: profilesData, error: profilesError } = await supabase
    .from('profiles')
    .select('*')
    .limit(1);

  if (profilesError) {
    console.log("\nNo 'profiles' table or error reading 'profiles':", profilesError.message);
  } else {
    console.log("\nSuccessfully connected to 'profiles' table!", profilesData);
  }

  // Test reading from 'clients'
  const { data: clientsData, error: clientsError } = await supabase
    .from('clients')
    .select('*')
    .limit(1);

  if (clientsError) {
    console.error("\nError reading from 'clients' table:", clientsError.message);
  } else {
    console.log("\nSuccessfully connected to 'clients' table!", clientsData);
  }
}

run();
