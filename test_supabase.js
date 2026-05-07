const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

console.log("Supabase URL:", supabaseUrl);
console.log("Supabase Key:", supabaseKey ? "Present (Starts with " + supabaseKey.substring(0, 15) + ")" : "Missing");

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env file!");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  console.log("\nAttempting signup...");
  const { data, error } = await supabase.auth.signUp({
    email: "debugtest" + Math.floor(Math.random() * 100000) + "@example.com",
    password: "Password123!",
  });

  if (error) {
    console.error("Signup Failed!");
    console.error("Error Code:", error.status);
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);
    console.error("Full Error Object:", JSON.stringify(error, null, 2));
  } else {
    console.log("Signup Succeeded!");
    console.log("User:", data.user);
  }
}

run();
