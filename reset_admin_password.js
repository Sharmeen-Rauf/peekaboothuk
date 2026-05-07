const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function run() {
  const adminId = 'd17c68be-1bbe-4bad-8003-91df71753f2e'; // sharmeepakistan8@gmail.com
  const newPassword = 'Admin@Peek2026';

  console.log("Resetting password for admin: sharmeepakistan8@gmail.com");
  
  const { data, error } = await supabase.auth.admin.updateUserById(adminId, {
    password: newPassword
  });

  if (error) {
    console.error("❌ Password reset failed:", error);
  } else {
    console.log("✅ Password reset successful!");
    console.log("Email: sharmeepakistan8@gmail.com");
    console.log("New Password:", newPassword);
  }
}

run();
