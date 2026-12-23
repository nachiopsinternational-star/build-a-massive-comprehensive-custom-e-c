import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ReviewForm from '../ReviewForm';

jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '1' }),
}));

describe('ReviewForm', () => {
  it('renders the review form', () => {
    render(<ReviewForm />);
    expect(screen.getByText('Submit a Review')).toBeInTheDocument();
  });

  it('submits the review', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    render(<ReviewForm />);
    fireEvent.change(screen.getByLabelText('Rating:'), { target: { value: '5' } });
    fireEvent.change(screen.getByLabelText('Comment:'), { target: { value: 'Great book!' } });
    fireEvent.click(screen.getByText('Submit Review'));
    expect(consoleSpy).toHaveBeenCalledWith('Review submitted:', { id: '1', rating: '5', comment: 'Great book!' });
  });
});