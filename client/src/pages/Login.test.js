// Manar Al-Khatri
import '@testing-library/jest-dom';
import { screen, render, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';

jest.mock('../api', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

import api from '../api';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Login Component', () => {

  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  const renderLogin = () => {
    return render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  };

  it('renders email input', () => {
    renderLogin();
    expect(
      screen.getByPlaceholderText(/Enter your email/i)
    ).toBeInTheDocument();
  });

  it('renders password input', () => {
    renderLogin();
    expect(
      screen.getByPlaceholderText(/Enter your password/i)
    ).toBeInTheDocument();
  });

  it('renders login button', () => {
    renderLogin();
    expect(
      screen.getByRole('button', { name: /Login/i })
    ).toBeInTheDocument();
  });

  it('shows error for empty email', async () => {
    renderLogin();

    fireEvent.click(screen.getByRole('button', { name: /Login/i }));

    expect(
      await screen.findByText(/Email is required/i)
    ).toBeInTheDocument();
  });

  it('shows error for invalid email format', async () => {
    renderLogin();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'invalidemail' } }
    );

    fireEvent.click(screen.getByRole('button', { name: /Login/i }));

    expect(
      await screen.findByText(/Invalid email format/i)
    ).toBeInTheDocument();
  });

  it('shows error for empty password', async () => {
    renderLogin();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'test@gmail.com' } }
    );

    fireEvent.click(screen.getByRole('button', { name: /Login/i }));

    expect(
      await screen.findByText(/Password is required/i)
    ).toBeInTheDocument();
  });

  it('redirects admin to /admin on successful login', async () => {
    api.post.mockResolvedValueOnce({
      data: {
        token: 'fake-token',
        user: { id: '1', name: 'Admin', email: 'admin@gmail.com', role: 'admin' }
      }
    });

    renderLogin();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'admin@gmail.com' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your password/i),
      { target: { value: '123456' } }
    );

    fireEvent.click(screen.getByRole('button', { name: /Login/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/admin');
    });
  });

  it('redirects user to /landing on successful login', async () => {
    api.post.mockResolvedValueOnce({
      data: {
        token: 'fake-token',
        user: { id: '2', name: 'Muna', email: 'muna@gmail.com', role: 'user' }
      }
    });

    renderLogin();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'muna@gmail.com' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your password/i),
      { target: { value: '123456' } }
    );

    fireEvent.click(screen.getByRole('button', { name: /Login/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/landing');
    });
  });

});