// Manar Al-Khatri
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { BrowserRouter } from "react-router-dom";

import EditExpense from "./EditExpense";

import api from "../api";

jest.mock("../api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    put: jest.fn(),
  },
}));

const mockExpense = {
  _id: "1",
  name: "Lunch",
  price: 50,
  category: "food",
  date: "2026-05-09",
};

describe("EditExpense Component", () => {
  beforeEach(() => {
    api.get.mockResolvedValue({
      data: mockExpense,
    });

    api.put.mockResolvedValue({
      data: {},
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderEditExpense = async () => {
    render(
      <BrowserRouter>
        <EditExpense />
      </BrowserRouter>
    );

    // wait until data loads
    await waitFor(() => {
      expect(
        screen.getByDisplayValue("Lunch")
      ).toBeInTheDocument();
    });
  };

  it("renders title", async () => {
    await renderEditExpense();

    expect(
      screen.getByText(/Edit Expense/i)
    ).toBeInTheDocument();
  });

  it("renders all fields", async () => {
    await renderEditExpense();

    expect(
      screen.getByPlaceholderText("Name")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Price")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /update/i,
      })
    ).toBeInTheDocument();
  });

  it("loads existing expense data", async () => {
    await renderEditExpense();

    expect(
      screen.getByDisplayValue("Lunch")
    ).toBeInTheDocument();

    expect(
      screen.getByDisplayValue("50")
    ).toBeInTheDocument();

    expect(
      screen.getByDisplayValue("2026-05-09")
    ).toBeInTheDocument();
  });

  it("allows updating name field", async () => {
    const user = userEvent.setup();

    await renderEditExpense();

    const nameInput =
      screen.getByPlaceholderText("Name");

    await user.clear(nameInput);

    await user.type(nameInput, "Dinner");

    expect(nameInput).toHaveValue("Dinner");
  });

  it("allows updating price field", async () => {
    const user = userEvent.setup();

    await renderEditExpense();

    const priceInput =
      screen.getByPlaceholderText("Price");

    await user.clear(priceInput);

    await user.type(priceInput, "75");

    expect(priceInput).toHaveValue("75");
  });

  it("allows changing category", async () => {
    await renderEditExpense();

    const select =
      screen.getByRole("combobox");

    fireEvent.change(select, {
      target: { value: "transport" },
    });

    expect(select.value).toBe("transport");
  });

  it("allows updating date field", async () => {
    const user = userEvent.setup();

    await renderEditExpense();

    const dateInput = screen.getByDisplayValue(
      "2026-05-09"
    );

    fireEvent.change(dateInput, {
      target: { value: "2026-05-15" },
    });

    expect(dateInput.value).toBe(
      "2026-05-15"
    );
  });
});