import { fireEvent, render, screen } from "@testing-library/react"
import { act } from "react"
import RestaurantMenu from "../RestaurantMenu"
import Header from "../Header"
import MOCK_DATA from "../mocks/resMenuMock.json"
import { Provider } from "react-redux"
import appStore from "../../utilities/appStore"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/jest-dom"
import Cart from "../Cart"
global.fetch = jest.fn(() =>{
    return Promise.resolve({
        json: () => Promise.resolve(MOCK_DATA)
    })
})


it("Should load Restaurant Menu Component",async() =>{
    await act(async()=>
        render(
            <BrowserRouter>
            <Provider store = {appStore}>
                <Header/>
            <RestaurantMenu/>
            <Cart/>
            </Provider>
            </BrowserRouter>
        )
    
    )
    const accordionHeader = screen.getByText("Biryani (5)")
    fireEvent.click(accordionHeader);
    const foodItems = screen.getAllByTestId("foodItems");
    expect(foodItems.length).toBe(5);
    expect(screen.getAllByText("Cart0 items")).toBeInTheDocument();
    const addBtn = screen.getAllByRole("button", {name:"Add +"})
    fireEvent.click(addBtn[0])
    expect(screen.getAllByText("Cart1 items")).toBeInTheDocument();
    fireEvent.click(addBtn[1])
    expect(screen.getAllByText("Cart2 items")).toBeInTheDocument();

   expect(screen.getAllByTestId("foodItems").length).toBe(7);                                 //as the item list will contain all the elements before and after adding to the cart.

   fireEvent.click(screen.getByRole("button", {name: "Clear Cart"}))
   expect(screen.getAllByTestId("foodItems").length).toBe(5);

   expect(screen.getByText("Cart is empty!!")).toBeInTheDocument();


})