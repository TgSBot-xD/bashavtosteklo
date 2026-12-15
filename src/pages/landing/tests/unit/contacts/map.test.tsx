import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ContactMap } from '../../../ui/contacts/map';

describe('ContactMap', () => {
  it('should render map container', () => {
    render(<ContactMap />);

    const map = screen.getByTitle('Башавтостекло на Яндекс Картах');

    expect(map).toBeInTheDocument();
    expect(map).toHaveAttribute('src', expect.stringContaining('yandex.ru/map-widget'));
    expect(map).toHaveAttribute('loading', 'lazy');
  });

  it('should include company coordinates in map URL', () => {
    render(<ContactMap />);

    expect(screen.getByTitle('Башавтостекло на Яндекс Картах')).toHaveAttribute(
      'src',
      expect.stringContaining('56.101349259825504%2C54.8229753078355'),
    );
  });

  it('should render "Открыть в Яндекс Картах" link', () => {
    render(<ContactMap />);

    const link = screen.getByRole('link', { name: 'Открыть в Яндекс Картах' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', expect.stringContaining('yandex.ru/maps'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render the correct 2GIS link', () => {
    render(<ContactMap />);

    const link = screen.getByRole('link', { name: 'Открыть в 2ГИС' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://go.2gis.com/7ovTn');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should switch to the alternative map at the same coordinates and back', async () => {
    const user = userEvent.setup();
    render(<ContactMap />);

    await user.click(screen.getByRole('button', { name: 'Показать OpenStreetMap' }));
    const frame = screen.getByTitle('Башавтостекло на OpenStreetMap');
    const url = new URL(frame.getAttribute('src')!);
    expect(url.origin).toBe('https://www.openstreetmap.org');
    expect(url.searchParams.get('marker')).toBe('54.8229753078355,56.101349259825504');
    expect(screen.getByRole('link', { name: 'Открыть в 2ГИС' })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Вернуться к Яндекс Картам' }));
    expect(screen.getByTitle('Башавтостекло на Яндекс Картах')).toBeInTheDocument();
  });

  it('should render address badge', () => {
    render(<ContactMap />);

    expect(screen.getByText('ул. Дмитрия Донского, 50а')).toBeInTheDocument();
  });
});
