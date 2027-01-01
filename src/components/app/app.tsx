import {BrowserRouter, Navigate, Route, Routes} from 'react-router';
import QuestsPage from '../../pages/quests-page/quests-page';
import QuestPage from '../../pages/quest-page/quest-page';
import BookingPage from '../../pages/booking-page/booking-page';
import LoginPage from '../../pages/login-page/login-page';
import MyQuestsPage from '../../pages/my-quests-page/my-quests-page';
import ContactsPage from '../../pages/contacts-page/contacts-page';
import Footer from '../footer/footer';
import Header from '../header/header';

function App() {
  return (
    <BrowserRouter>
      <div className="wrapper">
        <Header />
        <Routes>
          <Route element={<QuestsPage />} path="/" />
          <Route element={<QuestPage />} path="/quest" />
          <Route element={<BookingPage />} path="/booking" />
          <Route element={<LoginPage />} path="/login" />
          <Route element={<ContactsPage />} path="/contacts" />
          <Route element={<MyQuestsPage />} path="/my-quests" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
