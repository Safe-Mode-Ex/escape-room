import LoginForm from '../../components/login-form/login-form';
import QuestBackground from '../../components/quest-background/quest-background';

const LOGIN_BACKGROUND_IMAGE = 'maniac/maniac-size-m';

function LoginPage() {
  return (
    <main className="decorated-page login">
      <QuestBackground image={LOGIN_BACKGROUND_IMAGE} />
      <div className="container container--size-l">
        <div className="login__form">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
