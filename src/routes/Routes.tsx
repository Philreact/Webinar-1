import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from '../App';
import { AppWrapper } from '../AppWrapper';
import Publish from '../components/Publish';
import List from '../components/List';

interface CustomWindow extends Window {
  _qdnBase: string;
}
const customWindow = window as unknown as CustomWindow;
const baseUrl = customWindow?._qdnBase || '';

export function Routes() {
  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <AppWrapper />,
        children: [
          {
            index: true,
            element: <App />,
          },
          {
            path: 'publish',
            element: <Publish />,
          },
          {
            path: 'list',
            element: <List />,
          },
        ],
      },
    ],
    {
      basename: baseUrl,
    }
  );

  return <RouterProvider router={router} />;
}
