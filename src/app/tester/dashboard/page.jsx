import React from 'react'
import TestingDashboard from '@/components/Tester/Dashboard/TestingDashboard.jsx';
import TestingTopbar from '@/components/Tester/Dashboard/TopBar';


const page = () => {
  return (

    <div>
      <TestingTopbar />
      <TestingDashboard />
    </div>
  )
}

export default page;