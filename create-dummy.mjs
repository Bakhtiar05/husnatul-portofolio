import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://fitrqmmpulvgudcqbzji.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpdHJxbW1wdWx2Z3VkY3FiemppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5NjU0MzQsImV4cCI6MjA5OTU0MTQzNH0.bxB2fH2EEVXiYywSbwsrPg7XhXvqC3qDWz6SU9mBu70'
)

async function createDummy() {
  console.log('Registering dummy account...')
  const { data, error } = await supabase.auth.signUp({
    email: 'admin@husnatul.com',
    password: 'password123!',
    options: {
      data: {
        full_name: 'Admin Husnatul'
      }
    }
  })

  if (error) {
    console.error('Error:', error.message)
    return
  }

  console.log('Success! User ID:', data.user?.id)
  
  if (data.session) {
    console.log('User is logged in (Email confirmation is OFF)')
  } else {
    console.log('Session is null (Email confirmation is probably ON, or requires verification)')
  }
}

createDummy()
