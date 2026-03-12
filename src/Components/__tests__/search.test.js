import { fireEvent, render ,screen} from "@testing-library/react"
import Body from "../Body"
import MOCK_DATA from "../mocks/resListMock.json"
import { BrowserRouter } from "react-router-dom"
import { act } from "react"
import "@testing-library/jest-dom"
global.fetch = jest.fn(() =>{
    return Promise.resolve({
        json:() =>{
            return Promise.resolve(MOCK_DATA)
        }
    })
})

it("Should Search Res List for burger text input",async()=>{
    await act (async()=>
        render(
        <BrowserRouter>
        <Body/>
        </BrowserRouter>)
        )

const cardsBeforeSearch = screen.getAllByTestId("resCard")
expect(cardsBeforeSearch.length).toBe(20) 
const searchBtn = screen.getByRole("button",{name: "Search"})
// console.log(searchBtn)
const searchInput = screen.getByTestId("searchInput")
// console.log(searchInput)
fireEvent.change(searchInput,{target:{value:"burger"}});
fireEvent.click(searchBtn)
const cardsAfterSearch = screen.getAllByTestId("resCard")
expect(cardsAfterSearch.length).toBe(4)
});

it("Should Render Top rated Restaurant",async()=>{
    await act(async()=>
    render(
        <BrowserRouter>
        <Body/>
        </BrowserRouter>
    ))
    const cardsBeforeFilter = screen.getByTestId("resCard");
    expect(cardsBeforeFilter.length).toBe(20);
    const topRatedBtn = screen.getByRole("button", {name:"Top Rated restraunt"});
    fireEvent.click(topRatedBtn);
    const cardsAfterFilter = screen.getAllByTestId("resCard");
    expect(cardsAfterFilter.length).toBe(13);

    

})