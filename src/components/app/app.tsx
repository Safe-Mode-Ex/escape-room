import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import QuestsPage from '../../pages/quests-page/quests-page';
import QuestPage from '../../pages/quest-page/quest-page';
import BookingPage from '../../pages/booking-page/booking-page';
import LoginPage from '../../pages/login-page/login-page';
import MyQuestsPage from '../../pages/my-quests-page/my-quests-page';
import ContactsPage from '../../pages/contacts-page/contacts-page';
import Footer from '../footer/footer';
import Header from '../header/header';
import {AppRoute} from '../../types/routes';

function App() {
  return (
    <BrowserRouter>
      <div className="wrapper">
        <Header />
        <Routes>
          <Route element={<QuestsPage />} path={AppRoute.Quests} />
          <Route element={<QuestPage />} path={`${AppRoute.Quest}/:id`} />
          <Route element={<BookingPage />} path={AppRoute.Booking} />
          <Route element={<LoginPage />} path={AppRoute.Login} />
          <Route element={<ContactsPage />} path={AppRoute.Contacts} />
          <Route element={<MyQuestsPage />} path={AppRoute.MyQuests} />
          <Route element={<Navigate replace to={AppRoute.Quests} />} path={AppRoute.Any} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
