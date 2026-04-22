import RegisterForm from "./pages/RegisterForm";

function App() {
  return (
    <div className="grid grid-cols-2 min-h-screen">
      <div className="flex items-center justify-center p-6 bg-white">
        <RegisterForm />
      </div>

      <div className="flex items-center justify-center">
        <img
          src="https://www.invofest-harkatnegeri.com/assets/Maskot-Talkshow.png"
          alt="Register"
          className="w-96 h-auto"
        />
      </div>

    </div>
  );
}

export default App;