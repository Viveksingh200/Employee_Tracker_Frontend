import PerformanceTopbar from '@/components/project-manager/performance/PerformanceTopbar';
import PerformancePage from '@/components/project-manager/performance/PerformancePage';
import React from 'react'

const page = () => {
  return (
    <div>
      <PerformanceTopbar/>
      <PerformancePage/>
    </div>
  )
}

export default page;