import ReactDOM from "react-dom/client";
import React from "react";

function App() {
    return (
        <div className="container">
            <Header/>
            <Menu/>
            <Footer/>
        </div>
    );
}

function Pizza(props) {
    return (
        <div className = "pizza">
            <img src={props.photoName} alt={props.name}/>
            <h3>{props.name}</h3>
            <p>{props.ingredients}</p>
            <span>{props.price}</span>
        </div>
    );
}


function Menu() {
    return (
        <div>
            <main className='menu'>
                <h2>Our Menu</h2>
                <Pizza name="Pizza Spinaci"
                       ingredients ="Tomato, mozarella, spinach, and ricotta cheese"
                       photoName="pizzas/spinaci.jpg"
                       price={10}
                />
                <Pizza name = "Pizza Funghi" ingredients="Tomato, mozarella, mushrooms, and onion"
                photoName = "pizzas/funghi.jpg"
                price = {12}/>
            </main>
        </div>
    )
}

function Header() {
    return <header className="header"><h1>Fast React Pizza Co.</h1></header>
}

function Footer() {
    const hour = new Date().getHours();
    const workingHours = {open: 12, close: 22};
    const openHour = workingHours.open;
    const closeHour = workingHours.close;
    const isOpen = hour >= openHour && hour <= closeHour;
    console.log(isOpen);
    if (!isOpen) {
        alert(`Sorry we're closed.\nWe're happy to welcome you between ${openHour}:00 and ${closeHour}:00`);
    }
    return <footer className="footer">{new Date().toLocaleTimeString()}. We're currently open</footer>
}

export default App;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode> <App/> </React.StrictMode>);
