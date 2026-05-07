const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, serviceKey);

async function run() {
  console.log("Fetching from 'users' table using Service Role key...");
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .limit(5);

  if (error) {
    console.error("Fetch failed:", error);
  } else {
    console.log("Fetch succeeded!");
    console.log("Rows count:", data.length);
    if (data.length > 0) {
      console.log("Columns:", Object.keys(data[0]));
      console.log("Full records:", data);
    } else {
      console.log("The 'users' table is empty. Attempting a blank insert of ID only to discover schema columns...");
      const { data: insData, error: insError } = await supabase
        .from('users')
        .insert({ id: "00000000-0000-0000-0000-000000000000" })
        .select();
      if (insError) {
        console.error("Insert error:", insError);
      } else {
        console.log("Insert succeeded! Columns:", Object.keys(insData[0]));
      }
    }
  }
}

run();
