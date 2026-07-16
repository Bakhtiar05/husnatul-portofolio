const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function test() {
  console.log("Testing with ANON KEY...");
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  
  // Try to read products
  const { data, error } = await supabase.from('products').select('*').limit(1);
  console.log("Read products (anon):", error ? error.message : "Success");
  
  console.log("\nTesting with SERVICE ROLE KEY (which might be anon jwt)...");
  const supabase2 = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const { data: d2, error: e2 } = await supabase2.from('products').select('*').limit(1);
  console.log("Read products (service_key):", e2 ? e2.message : "Success");
}

test();
