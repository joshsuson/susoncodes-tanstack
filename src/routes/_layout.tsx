import { Outlet, createFileRoute, useLocation } from '@tanstack/react-router'
import styles from '../webtui.module.css'
import Header from '@/components/Header'

export const Route = createFileRoute('/_layout')({
  component: RouteComponent,
})

function RouteComponent() {
  const location = useLocation()
  const pathname = location.pathname
  return (
    <div className={styles.container}>
      <Header isHomepage={pathname === '/'} />
      <Outlet />
    </div>
  )
}
