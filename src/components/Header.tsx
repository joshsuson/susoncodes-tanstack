import { Link } from '@tanstack/react-router'
import classnames from 'classnames'
import Logo from './Logo'

export default function Header({ isHomepage }: { isHomepage: boolean }) {
  return (
    <header
      box-="round"
      shear-="top"
      className={classnames('max-w-7xl mx-auto my-12', {
        'max-w-xl': isHomepage,
      })}
    >
      <div className="bg-(--background0) inline px-2 ml-2">
        <span>navigation</span>
      </div>
      <div
        className={classnames('flex items-center justify-between px-4 py-1', {
          'justify-center': isHomepage,
        })}
      >
        {!isHomepage && (
          <div>
            <div>
              <Logo />
            </div>
          </div>
        )}
        <nav className="flex space-x-4 items-center">
          <Link className="underline" to="/">
            Home
          </Link>

          <Link className="underline" to="/blog">
            Blog
          </Link>

          <Link className="underline" to="/projects">
            Projects
          </Link>
          <button variant-="green" box-="round" className="px-4!">
            Get To Know Me!
          </button>
        </nav>
      </div>
    </header>
  )
}
