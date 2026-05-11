import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserForm } from '../UserForm';

describe('UserForm', () => {
  it('shows validation errors when submitting empty form', async () => {
    const onSubmit = vi.fn();
    render(<UserForm onSubmit={onSubmit} />);

    fireEvent.submit(screen.getByRole('button', { name: /create user/i }));

    await waitFor(() => {
      expect(screen.getByText(/at least 3 characters/i)).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with valid data', async () => {
    const onSubmit = vi.fn();
    render(<UserForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByPlaceholderText(/john doe/i), 'Alice Johnson');
    await userEvent.click(screen.getByRole('button', { name: /^member$/i }));
    fireEvent.submit(screen.getByRole('button', { name: /create user/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ fullName: 'Alice Johnson', role: 'MEMBER' }),
        expect.anything(),
      );
    });
  });

  it('shows Remove User button in edit mode', () => {
    const onRemove = vi.fn();
    render(
      <UserForm
        defaultValues={{ id: '1', fullName: 'Bob', role: 'STAFF', createdAt: '' }}
        onSubmit={vi.fn()}
        onRemove={onRemove}
      />,
    );
    expect(screen.getByRole('button', { name: /remove user/i })).toBeInTheDocument();
  });
});
