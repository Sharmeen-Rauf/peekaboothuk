const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function run() {
  const adminEmail = 'sharmeepakistan8@gmail.com';
  const newPassword = 'peek1234';

  // Find admin user by email
  const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();
  
  if (listError) {
    console.error("List users failed:", listError);
    return;
  }

  const adminUser = users.find(u => u.email === adminEmail);
  
  if (!adminUser) {
    console.error("Admin user not found with email:", adminEmail);
    console.log("Available emails:", users.map(u => u.email));
    return;
  }

  console.log("Found admin user:", adminUser.id, adminUser.email);
  console.log("Email confirmed?", adminUser.email_confirmed_at ? "YES" : "NO");

  // First confirm email if not confirmed
  if (!adminUser.email_confirmed_at) {
    console.log("Confirming email first...");
    const { error: confirmError } = await supabase.auth.admin.updateUserById(adminUser.id, {
      email_confirm: true
    });
    if (confirmError) console.error("Email confirm failed:", confirmError);
    else console.log("✅ Email confirmed!");
  }

  // Reset password
  console.log("Setting new password...");
  const { data, error } = await supabase.auth.admin.updateUserById(adminUser.id, {
    password: newPassword
  });

  if (error) {
    console.error("❌ Password reset failed:", error);
  } else {
    console.log("✅ Password reset successful!");
    console.log("");
    console.log("=== ADMIN LOGIN CREDENTIALS ===");
    console.log("Email:    " + adminEmail);
    console.log("Password: " + newPassword);
    console.log("===============================");
  }

  // Now test login
  console.log("\nTesting login...");
  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: adminEmail,
    password: newPassword,
  });

  if (signInError) {
    console.error("❌ Login test FAILED:", signInError.message);
  } else {
    console.log("✅ Login test PASSED! User ID:", signInData.user?.id);
  }
}

run();
