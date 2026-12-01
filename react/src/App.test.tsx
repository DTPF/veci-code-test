import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import App from './App';

const getTexts = () => screen.getAllByRole('option').map((item) => item.textContent);

const openDialog = async (user: UserEvent) => {
  await user.click(screen.getByRole('button', { name: 'Add' }));
  return within(screen.getByRole('dialog'));
};

describe('App', () => {
  it('shows the initial items with nothing to delete or undo', () => {
    render(<App />);
    expect(getTexts()).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
  });

  it('adds an item from the dialog', async () => {
    const user = userEvent.setup();
    render(<App />);
    const dialog = await openDialog(user);
    await user.type(dialog.getByRole('textbox'), 'Item 5');
    await user.click(dialog.getByRole('button', { name: 'Add' }));

    expect(getTexts()).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not let an empty item be added', async () => {
    const user = userEvent.setup();
    render(<App />);
    const dialog = await openDialog(user);
    await user.type(dialog.getByRole('textbox'), '   ');

    expect(dialog.getByRole('button', { name: 'Add' })).toBeDisabled();
  });

  it('adds nothing when the dialog is cancelled', async () => {
    const user = userEvent.setup();
    render(<App />);
    const dialog = await openDialog(user);
    await user.type(dialog.getByRole('textbox'), 'Item 5');
    await user.click(dialog.getByRole('button', { name: 'Cancel' }));

    expect(getTexts()).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
  });

  it('deletes all the selected items', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByText('Item 2'));
    await user.click(screen.getByText('Item 4'));
    expect(screen.getByText('Item 2')).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(getTexts()).toEqual(['Item 1', 'Item 3']);
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled();
  });

  it('deletes an item on double click', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.dblClick(screen.getByText('Item 3'));

    expect(getTexts()).toEqual(['Item 1', 'Item 2', 'Item 4']);
  });

  it('selects with Space and deletes the selection with Delete', async () => {
    const user = userEvent.setup();
    render(<App />);
    screen.getByText('Item 2').focus();
    await user.keyboard(' ');
    expect(screen.getByText('Item 2')).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Delete}');
    expect(getTexts()).toEqual(['Item 1', 'Item 3', 'Item 4']);
  });

  it('undoes the changes one by one', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.dblClick(screen.getByText('Item 1'));
    await user.dblClick(screen.getByText('Item 2'));

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(getTexts()).toEqual(['Item 2', 'Item 3', 'Item 4']);

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(getTexts()).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
  });
});
