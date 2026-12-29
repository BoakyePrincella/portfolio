import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: 'terminal',
    HydrateFallback: () => null,
    lazy: async () => ({ Component: (await import('./pages/TerminalPage')).TerminalPage }),
  },
  {
    element: <Layout />,
    // Shown only if a case study is the first page opened and its code is still loading.
    HydrateFallback: () => null,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'projects/:slug',
        lazy: async () => ({ Component: (await import('./pages/ProjectPage')).ProjectPage }),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
