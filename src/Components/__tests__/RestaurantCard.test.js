import { render, screen } from "@testing-library/react";
import RestrauntCard, {withPromotedLabel} from "../RestrauntCard";
import MOCK_DATA from "../mocks/resCardMock.json"
import "@testing-library/jest-dom"



it("Should render RestaurantCard component with props data ",()=>{
    render(<RestrauntCard resData = {MOCK_DATA}/>);
    const name = screen.getByText("Burger Singh(Big Punjabi Burgers)")
    expect(name).toBeInTheDocument();
})
it("Should render RestaurantCard component with promoted label ",()=>{
    const RestrauntPromotedLabel = withPromotedLabel(RestrauntCard)
    render(<RestrauntPromotedLabel resData = {MOCK_DATA}/>);
    const name = screen.getByText("Promoted")
    expect(name).toBeInTheDocument();
})