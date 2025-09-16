import ReactDOM from "react-dom/client";
import React from "react";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
    return (
        <div className="container">
            <Header/>
            <Menu/>
            <Footer/>
        </div>
    );
}

function Header() {
  return <header className="header"><h1>Fast React Pizza Co.</h1></header>
}

function Menu() {
  return (
    <div>
      <main className='menu'>
        <h2>Our Menu</h2>
        <ul className = "pizzas">
        {pizzaData.map(pizza => <Pizza pizzaObj = {pizza} key={pizza.name} />)}
        </ul>
      </main>
    </div>
  )
}


function Pizza(props) {
    return (
        <li className = "pizza">
            <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name}/>
            <h3>{props.pizzaObj.name}</h3>
            <p>{props.pizzaObj.ingredients}</p>
            <span>{props.pizzaObj.price}</span>
        </li>
    );
}


function Footer() {
    const hour = new Date().getHours();
    const workingHours = {open: 12, close: 22};
    const openHour = workingHours.open;
    const closeHour = workingHours.close;
    const isOpen = hour >= openHour && hour <= closeHour;
    console.log(isOpen);
    if (!isOpen) {
        // alert(`Sorry we're closed.\nWe're happy to welcome you between ${openHour}:00 and ${closeHour}:00`);
    }
    return <footer className="footer">{new Date().toLocaleTimeString()}. We're currently open</footer>
}

export default App;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode> <App/> </React.StrictMode>);
