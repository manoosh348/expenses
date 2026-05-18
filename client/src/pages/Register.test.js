// Manar Al-Khatri
import '@testing-library/jest-dom';
import { screen, render, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Register from './Register';

jest.mock('../api', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

describe('Register Component', () => {

  const renderRegister = () => {
    return render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    );
  };

  it('renders the register form title', () => {
    renderRegister();
    // ✅ target heading specifically to avoid matching button
    expect(
      screen.getByRole('heading', { name: /Create Account/i })
    ).toBeInTheDocument();
  });

  it('renders name input', () => {
    renderRegister();
    expect(
      screen.getByPlaceholderText(/Enter your name/i)
    ).toBeInTheDocument();
  });

  it('renders email input', () => {
    renderRegister();
    expect(
      screen.getByPlaceholderText(/Enter your email/i)
    ).toBeInTheDocument();
  });

  it('renders password input', () => {
    renderRegister();
    expect(
      screen.getByPlaceholderText(/At least 6 characters/i)
    ).toBeInTheDocument();
  });

  it('renders confirm password input', () => {
    renderRegister();
    expect(
      screen.getByPlaceholderText(/Repeat your password/i)
    ).toBeInTheDocument();
  });

  it('renders gender selection cards', () => {
    renderRegister();
    // ✅ use getAllByText since multiple elements may match
    expect(screen.getAllByText(/Male/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Female/i)[0]).toBeInTheDocument();
  });

  it('renders create account button', () => {
    renderRegister();
    expect(
      screen.getByRole('button', { name: /Create Account/i })
    ).toBeInTheDocument();
  });

  it('renders login link', () => {
    renderRegister();
    expect(
      screen.getByText(/Already have an account/i)
    ).toBeInTheDocument();
  });

  it('shows validation error for empty name', async () => {
    renderRegister();

    fireEvent.click(
      screen.getByRole('button', { name: /Create Account/i })
    );

    expect(
      await screen.findByText(/Name is required/i)
    ).toBeInTheDocument();
  });

  it('shows validation error for invalid email', async () => {
    renderRegister();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your name/i),
      { target: { value: 'Test User' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'invalidemail' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Create Account/i })
    );

    expect(
      await screen.findByText(/Invalid email format/i)
    ).toBeInTheDocument();
  });

  it('shows validation error for short password', async () => {
    renderRegister();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your name/i),
      { target: { value: 'Test User' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'test@gmail.com' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/At least 6 characters/i),
      { target: { value: '123' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Create Account/i })
    );

    expect(
      await screen.findByText(/at least 6 characters/i)
    ).toBeInTheDocument();
  });

  it('shows error when passwords do not match', async () => {
    renderRegister();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your name/i),
      { target: { value: 'Test User' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'test@gmail.com' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/At least 6 characters/i),
      { target: { value: '123456' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Repeat your password/i),
      { target: { value: '654321' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Create Account/i })
    );

    expect(
      await screen.findByText(/Passwords do not match/i)
    ).toBeInTheDocument();
  });

  it('shows error when gender is not selected', async () => {
    renderRegister();

    fireEvent.change(
      screen.getByPlaceholderText(/Enter your name/i),
      { target: { value: 'Test User' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Enter your email/i),
      { target: { value: 'test@gmail.com' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/At least 6 characters/i),
      { target: { value: '123456' } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Repeat your password/i),
      { target: { value: '123456' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Create Account/i })
    );

    expect(
      await screen.findByText(/Please select your gender/i)
    ).toBeInTheDocument();
  });

});