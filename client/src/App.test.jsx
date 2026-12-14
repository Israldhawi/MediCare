
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import { store } from "./store/store";
import App from "./App";

// Setup function for rendering the application
function setup() {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  );
}

// MediCare frontend tests
describe("MediCare frontend", () => {

  // Test 1: Check if the brand header is displayed
  it("renders brand header", () => {
    setup();

    expect(
      screen.getByText(/MediCare/i)
    ).toBeTruthy();
  });

  // Test 2: Check if the Home page hero content is displayed
  it("renders Home hero content", () => {
    setup();

    expect(
      screen.getByText(/Find the right doctor/i)
    ).toBeTruthy();
  });

  // Test 3: Check if the Doctors navigation link exists
  it("shows navigation to doctors", () => {
    setup();

    expect(
      screen.getByRole("link", {
        name: "Doctors",
      })
    ).toBeTruthy();
  });

  // Test 4: Check if the doctor search input exists
  it("includes doctor search input", () => {
    setup();

    expect(
      screen.getByLabelText(/Search doctors/i)
    ).toBeTruthy();
  });

});
