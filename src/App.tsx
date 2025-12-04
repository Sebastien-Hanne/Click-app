import Counter from './clicker';
import TextInput from './textinput';
import Chrono from './chrono';
import ColorClick from './colorClick';
import './style.css'
import Horloge from './horloge';
import Chronometre from './chronoStart';

export default function App() {

  return (
    <div>
      <Counter/>
      <Chrono/>
      <TextInput/>
      <ColorClick/>
      <Horloge/>
      <Chronometre/>
    </div>
  )

}

