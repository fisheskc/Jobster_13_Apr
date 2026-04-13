import { Outlet } from 'react-router-dom';

const SharedLayout = () => {
  return (
    <main className='dashboard'>
      <div className='dasdhboard-page'>
        SharedLayout
        <Outlet />
      </div>
    </main>
  )
}

export default SharedLayout

