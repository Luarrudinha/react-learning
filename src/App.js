import './App.css';
import Eventos from './components/Eventos';
import Form from './components/Form';
import SayMyName


 from './components/SayMyName';
function App() {
  return (
    <div className="App">
      <h1>Testando CSS</h1>
      <Eventos numero="1"/>
      <Eventos numero="2"/>
      <Form/>
      <SayMyName nome ="Luana"/>
    </div>
  );
}

export default App;
