// Manar Al-Khatri
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";

import Reports from "./Reports";
import expenseReducer from "../redux/expenseSlice";

// ✅ correct mock — api is a default export with .get method
jest.mock('../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn().mockResolvedValue({ data: [] }),
  },
}));

describe("Reports Component", () => {

  beforeEach(() => {
    localStorage.setItem("token", "test-token");
  });

  afterEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  const renderReports = (expenses = []) => {
    const store = configureStore({
      reducer: {
        expense: expenseReducer,
      },
      preloadedState: {
        expense: {
          list: expenses,
        },
      },
    });

    return render(
      <Provider store={store}>
        <BrowserRouter>
          <Reports />
        </BrowserRouter>
      </Provider>
    );
  };

  it("renders the Reports component with title", () => {
    renderReports();
    expect(
      screen.getByText(/📊 Reports Dashboard/i)
    ).toBeInTheDocument();
  });

  it("displays filter type dropdown", () => {
    renderReports();
    const filterDropdown = screen.getAllByRole("combobox")[0];
    expect(filterDropdown).toBeInTheDocument();
  });

  it("displays Monthly and Yearly filter options", () => {
    renderReports();

    const monthlyOption = screen.getByRole("option", {
      name: /Monthly/i,
    });
    const yearlyOption = screen.getByRole("option", {
      name: /Yearly/i,
    });

    expect(monthlyOption).toBeInTheDocument();
    expect(yearlyOption).toBeInTheDocument();
  });

  it("displays month selector when Monthly filter selected", () => {
    renderReports();

    const filterDropdown = screen.getAllByRole("combobox")[0];
    expect(filterDropdown.value).toBe("month");

    const monthSelector = screen.getAllByRole("combobox")[1];
    expect(monthSelector).toBeInTheDocument();
  });

  it("displays year input when Yearly filter selected", () => {
    renderReports();

    const filterDropdown = screen.getAllByRole("combobox")[0];
    fireEvent.change(filterDropdown, { target: { value: "year" } });

    const yearInput = screen.getByPlaceholderText(/Enter year/i);
    expect(yearInput).toBeInTheDocument();
  });

  it("displays empty state message when no expenses", () => {
    renderReports([]);
    expect(
      screen.getByText(/No expenses found for this period/i)
    ).toBeInTheDocument();
  });

  it("displays total box", () => {
    renderReports();
    expect(screen.getByText(/💰 Total:/i)).toBeInTheDocument();
  });

  it("displays 0.00 total when no expenses", () => {
    renderReports([]);
    expect(screen.getByText(/💰 Total:/i)).toBeInTheDocument();
    expect(screen.getByText(/0.00/)).toBeInTheDocument();
  });

  it("changes filter type on dropdown change", () => {
    renderReports();

    const filterDropdown = screen.getAllByRole("combobox")[0];
    fireEvent.change(filterDropdown, { target: { value: "year" } });
    expect(filterDropdown.value).toBe("year");
  });

  it("loads expenses on mount", async () => {
    renderReports([]);
    await waitFor(() => {
      expect(screen.getByText(/💰 Total:/i)).toBeInTheDocument();
    });
  });

  it("filters expenses by selected month", async () => {
    const expenses = [
      {
        _id: "1",
        name: "Food",
        price: 50,
        category: "food",
        date: "2026-01-15",
      },
      {
        _id: "2",
        name: "Transport",
        price: 20,
        category: "transport",
        date: "2026-02-10",
      },
    ];

    renderReports(expenses);

    const monthSelector = screen.getAllByRole("combobox")[1];
    fireEvent.change(monthSelector, { target: { value: "0" } });

    await waitFor(() => {
      expect(screen.getByText(/food/i)).toBeInTheDocument();
    });
  });

  it("displays category icons in cards", () => {
    const expenses = [
      {
        _id: "1",
        name: "Food",
        price: 50,
        category: "food",
        date: "2026-01-15",
      },
    ];

    renderReports(expenses);
    expect(screen.getByText(/🍔/)).toBeInTheDocument();
  });

  it("displays total amount for each category", () => {
    const expenses = [
      {
        _id: "1",
        name: "Burger",
        price: 50,
        category: "food",
        date: "2026-01-15",
      },
      {
        _id: "2",
        name: "Pizza",
        price: 30,
        category: "food",
        date: "2026-01-16",
      },
    ];

    renderReports(expenses);
    expect(screen.getAllByText(/80.00/)[0]).toBeInTheDocument();
  });

});