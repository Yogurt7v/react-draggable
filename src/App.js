import './App.css';
import shelf from './images/shelf.svg';
import cart from './images/cart.svg';
import vine from './images/vine.svg';
import water from './images/water.svg';
import jam from './images/jam.svg';
import cheese from './images/cheese.svg';
import meat from './images/meat.svg';
import chicken from './images/chicken.svg';
import chips from './images/chips.svg';
import pineapple from './images/pineapple.svg';
import bananas from './images/bananas.svg';
import apple from './images/apple.svg';
import salat from './images/salat.svg';
import Draggable from 'react-draggable';

function App() {
  return (
    <div className="App">
      <div className="shelf">
        <img src={shelf} alt="shelf" />
        <div className="first_shelf_wrapper">
          <div className="first_shelf">
            <Draggable>
              <img src={vine} alt="vine" draggable="true" className="vine" />
            </Draggable>
            <Draggable>
              <img src={water} alt="water" draggable="true" className="water" />
            </Draggable>
            <Draggable>
              <img src={jam} alt="jam" draggable="true" className="jam" id="drag-image" />
            </Draggable>
            <Draggable>
              <img src={cheese} alt="cheese" draggable="true" className="cheese" />
            </Draggable>
          </div>
        </div>
        <div className="second_shelf_wrapper">
          <div className="second_shelf">
            <Draggable>
              <img src={meat} alt="meat" draggable="true" className="meat" />
            </Draggable>
            <Draggable>
              <img src={chicken} alt="chicken" draggable="true" className="chicken" />
            </Draggable>
            <Draggable>
              <img src={chips} alt="chips" draggable="true" className="chips" />
            </Draggable>
          </div>
        </div>
        <div className="third_shelf_wrapper">
          <div className="third_shelf">
            <Draggable>
              <img
                src={pineapple}
                alt="pineapple"
                draggable="true"
                className="pineapple"
              />
            </Draggable>
            <Draggable>
              <img src={bananas} alt="bananas" draggable="true" className="bananas" />
            </Draggable>
            <Draggable>
              <img src={apple} alt="apple" draggable="true" className="apple" />
            </Draggable>
            <Draggable>
              <img src={salat} alt="salat" draggable="true" className="salat" />
            </Draggable>
          </div>
        </div>
      </div>
      <div className="cart-wrapper">
        <img src={cart} alt="cart" id="drop-zone" />
      </div>
    </div>
  );
}

export default App;
