import { BrowserRouter, Route, Routes } from 'react-router';

import { HomePage } from '~/pages/home-page';
import { ROUTES } from '~/shared/configs/routes';

import { App } from '../../components';

const Routing: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.root()} element={<App />} />

        <Route index element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
