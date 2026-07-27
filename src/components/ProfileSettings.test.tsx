import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProfileSettings from './ProfileSettings';

describe('ProfileSettings', () => {
  it('renders all form elements', () => {
    render(<ProfileSettings />);
    expect(screen.getByRole('heading', { name: /Profile Settings/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Bio/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Interface Theme/i)).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /Subscribe to the FlyRank AI newsletter/i })).toBeInTheDocument();
  });

  it('validates fields and shows errors for invalid inputs', async () => {
    render(<ProfileSettings />);
    
    const submitButton = screen.getByRole('button', { name: /Save Configuration/i });
    
    // Trigger validations
    fireEvent.click(submitButton);

    expect(await screen.findByText(/Username must be at least 3 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
  });

  it('shows error for non-flyrank.ai emails', async () => {
    render(<ProfileSettings />);
    
    const usernameInput = screen.getByLabelText(/Username/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const submitButton = screen.getByRole('button', { name: /Save Configuration/i });

    fireEvent.change(usernameInput, { target: { value: 'janesmith' } });
    fireEvent.change(emailInput, { target: { value: 'jane@gmail.com' } });
    fireEvent.click(submitButton);

    expect(await screen.findByText(/Email must belong to the @flyrank.ai domain/i)).toBeInTheDocument();
  });

  it('submits successfully with valid data', async () => {
    render(<ProfileSettings />);
    
    const usernameInput = screen.getByLabelText(/Username/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const submitButton = screen.getByRole('button', { name: /Save Configuration/i });

    fireEvent.change(usernameInput, { target: { value: 'janesmith' } });
    fireEvent.change(emailInput, { target: { value: 'jane@flyrank.ai' } });
    
    fireEvent.click(submitButton);
    
    // Verify submitting state
    expect(await screen.findByRole('button', { name: /Saving settings.../i })).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    // Wait for submission to finish (takes 1.5s)
    expect(await screen.findByText(/Settings saved successfully for janesmith!/i, {}, { timeout: 2000 })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /Save Configuration/i })).not.toBeDisabled();
  });
});
