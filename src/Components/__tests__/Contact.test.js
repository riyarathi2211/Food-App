import Contact from "../Contact"
import "@testing-library/jest-dom";
const { render, screen } = require("@testing-library/react")

describe("Contact Us page test cases",()=>{

  beforeAll(() =>{
    console.log("Before All")
  })
  
  beforeEach(() =>{
    console.log("Before Each")
  })
  afterAll(() =>{
    console.log("After All")
  })

  afterEach(() =>{
    console.log("After Each")
  })

test("should load contact us component", () => {
  render(<Contact/>);
  const heading = screen.getByRole("heading");
  expect(heading).toBeInTheDocument();
})
test("should load button contact us component", () => {
  render(<Contact/>);
  const button = screen.getByRole("button");
  // console.log(button)
  expect(button).toBeInTheDocument();
})
test("should load button contact us component", () => {
  render(<Contact/>);
  const inputName = screen.getByPlaceholderText("name");
  expect(inputName).toBeInTheDocument();
})
it("should load 2 input boxes on the contact us component",()=>{
  render(<Contact/>);
  const inputBoxes = screen.getAllByRole("textbox")
  // console.log(inputBoxes)
   expect(inputBoxes.length).toBe(2);
})
})
