import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const add = async (user, text, amount) => {
  await user.clear(screen.getByLabelText('Text'));
  await user.type(screen.getByLabelText('Text'), text);
  await user.clear(screen.getByLabelText(/Amount/));
  await user.type(screen.getByLabelText(/Amount/), amount);
  await user.click(screen.getByRole('button', { name: 'Add Transaction' }));
};

const balance = () => screen.getByRole('heading', { level: 1 });
const totalFor = (title) =>
  within(screen.getByRole('heading', { name: title }).parentElement).getByRole('paragraph');

test('starts empty', () => {
  render(<App />);
  expect(balance()).toHaveTextContent('$0.00');
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
});

test('adds income and expenses and updates the totals', async () => {
  const user = userEvent.setup();
  render(<App />);
  await add(user, 'Salary', '1500');
  await add(user, 'Rent', '-600.50');

  expect(balance()).toHaveTextContent('$899.50');
  expect(totalFor('Income')).toHaveTextContent('1500.00');
  expect(totalFor('Expense')).toHaveTextContent('600.50');

  const items = screen.getAllByRole('listitem');
  expect(items[0]).toHaveTextContent('Rent -$600.5');
  expect(items[0]).toHaveClass('minus');
  expect(items[1]).toHaveTextContent('Salary +$1500');
  expect(items[1]).toHaveClass('plus');
});

test('deletes only the chosen transaction', async () => {
  const user = userEvent.setup();
  render(<App />);
  await add(user, 'Salary', '1500');
  await add(user, 'Rent', '-600');
  await user.click(within(screen.getAllByRole('listitem')[0]).getByRole('button'));

  expect(screen.queryByText(/Rent/)).not.toBeInTheDocument();
  expect(screen.getByText(/Salary/)).toBeInTheDocument();
  expect(balance()).toHaveTextContent('$1500.00');
});
