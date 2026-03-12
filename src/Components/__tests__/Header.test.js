import { fireEvent, render , screen } from "@testing-library/react";
import Header from "../Header";
import { Provider } from "react-redux";
import appStore from "../../utilities/appStore";
import "@testing-library/jest-dom"
import { BrowserRouter } from "react-router-dom";
it("Should load Header component with a login button",() =>{
      render(
      <BrowserRouter>
      <Provider store={appStore}>
         
       <Header/>
       
      </Provider>
      </BrowserRouter>
    
    
    );
    const loginButton = screen.getByRole("button",{name: "Login"});
    // const loginButton = screen.getByText("Login")

    expect(loginButton).toBeInTheDocument();
})

it("Should load Header component with a cartItem button",() =>{
      render(
      <BrowserRouter>
      <Provider store={appStore}>
         
       <Header/>
       
      </Provider>
      </BrowserRouter>
    
    
    );
    // const cartItem = screen.getByText("Cart2 items");
    const cartItem = screen.getByText(/Cart/);


    expect(cartItem).toBeInTheDocument();
})
it("Should load Header component with a cartItem button",() =>{
      render(
      <BrowserRouter>
      <Provider store={appStore}>
         
       <Header/>
       
      </Provider>
      </BrowserRouter>
    
    
    );
    // const cartItem = screen.getByText("Cart2 items");
    const loginButton = screen.getByRole("button", {name: "Login"});

   fireEvent.click(loginButton)
    const logoutButton = screen.getByRole("button", {name: "Logout"});

    expect(logoutButton).toBeInTheDocument();
})