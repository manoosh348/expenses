// Manar Al-Khatri
import '@testing-library/jest-dom';

import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';

import { Provider } from 'react-redux';

import { configureStore } from '@reduxjs/toolkit';

import { BrowserRouter } from 'react-router-dom';

import Home from './Home';

import expenseReducer from '../redux/expenseSlice';

import api from '../api';

// Mock API
jest.mock('../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

// Mock navigation
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Home Component', () => {
  let store;

  beforeEach(() => {
    api.get.mockResolvedValue({
      data: [],
    });

    store = configureStore({
      reducer: {
        expense: expenseReducer,
      },
    });

    mockNavigate.mockClear();

    localStorage.clear();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderHome = async () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Expenses:/i)
      ).toBeInTheDocument();
    });
  };

  it('renders the Home component title', async () => {
    await renderHome();

    expect(
      screen.getByText(/Expenses:/i)
    ).toBeInTheDocument();
  });

  it('displays Add Expense button', async () => {
    await renderHome();

    const addBtn =
      screen.getByText(/\+ Add Expense/i);

    expect(addBtn).toBeInTheDocument();
  });

  it('displays Reports button', async () => {
    await renderHome();

    const reportBtn =
      screen.getByText(/Reports 📊/i);

    expect(reportBtn).toBeInTheDocument();
  });

  it('displays Logout button', async () => {
    await renderHome();

    const logoutBtn =
      screen.getByText(/Logout/i);

    expect(logoutBtn).toBeInTheDocument();
  });

  it('displays empty state message when no expenses exist', async () => {
    await renderHome();

    expect(
      screen.getByText(/No expenses yet/i)
    ).toBeInTheDocument();
  });

  it('displays total as 0 OMR when no expenses', async () => {
    await renderHome();

    expect(
      screen.getByText(/Total: 0.00 OMR/i)
    ).toBeInTheDocument();
  });

  it('navigates to add page when Add Expense button clicked', async () => {
    await renderHome();

    const addBtn =
      screen.getByText(/\+ Add Expense/i);

    fireEvent.click(addBtn);

    expect(mockNavigate)
      .toHaveBeenCalledWith('/add');
  });

  it('navigates to reports page when Reports button clicked', async () => {
    await renderHome();

    const reportBtn =
      screen.getByText(/Reports 📊/i);

    fireEvent.click(reportBtn);

    expect(mockNavigate)
      .toHaveBeenCalledWith('/reports');
  });

  it('clears localStorage and navigates to login on logout', async () => {
    localStorage.setItem(
      'token',
      'test-token'
    );

    await renderHome();

    const logoutBtn =
      screen.getByText(/Logout/i);

    fireEvent.click(logoutBtn);

    expect(
      localStorage.getItem('token')
    ).toBeNull();

    expect(mockNavigate)
      .toHaveBeenCalledWith('/');
  });
});